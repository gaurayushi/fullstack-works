import path from 'node:path';
import type { Request, Response } from 'express';
import {
  Application,
  STATUS_TRANSITIONS,
  type ApplicationStatus,
} from '../models/Application.js';
import { Job } from '../models/Job.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { isDuplicateKeyError } from '../utils/mongoErrors.js';

/**
 * POST /api/jobs/:id/apply — candidate applies, optionally uploading a resume.
 *
 * The unique (job, applicant) index is what actually prevents double
 * applications; the pre-check below only exists to return a friendlier error
 * than a raw duplicate-key failure when two requests race.
 */
export const applyToJob = asyncHandler(async (req: Request, res: Response) => {
  const jobId = req.params.id;
  const userId = req.user!.id;

  const job = await Job.findById(jobId);
  if (!job) throw ApiError.notFound('Job not found');
  if (job.status !== 'open') throw ApiError.badRequest('This job is no longer accepting applications');

  if (!req.file) throw ApiError.badRequest('A resume is required to apply');

  let application;
  try {
    application = await Application.create({
      job: job._id,
      applicant: userId,
      resume: {
        // Keep only the base name: the client controls this string and could
        // otherwise smuggle a path into the Content-Disposition header.
        filename: path.basename(req.file.originalname),
        contentType: req.file.mimetype,
        size: req.file.size,
        data: req.file.buffer,
      },
      coverLetter: req.body.coverLetter,
      history: [{ status: 'applied', at: new Date() }],
    });
  } catch (err) {
    if (isDuplicateKeyError(err)) {
      throw ApiError.conflict('You have already applied to this job');
    }
    throw err;
  }

  // $inc is atomic server-side, so concurrent applicants cannot clobber
  // each other's increment the way a read-modify-write would.
  await Job.updateOne({ _id: job._id }, { $inc: { applicantCount: 1 } });

  res.status(201).json({ success: true, data: application });
});

/** GET /api/applications/mine — the candidate's own applications. */
export const listMyApplications = asyncHandler(async (req: Request, res: Response) => {
  const { status, page, limit } = req.query as unknown as {
    status?: ApplicationStatus;
    page: number;
    limit: number;
  };

  const filter = { applicant: req.user!.id, ...(status ? { status } : {}) };

  const [applications, total] = await Promise.all([
    Application.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('job', 'title company location type workMode status salaryMin salaryMax')
      .lean(),
    Application.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: applications,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  });
});

/** GET /api/jobs/:id/applications — recruiter views the pipeline for one job. */
export const listJobApplications = asyncHandler(async (req: Request, res: Response) => {
  const job = await Job.findById(req.params.id);
  if (!job) throw ApiError.notFound('Job not found');
  assertOwnsJob(job.postedBy.toString(), req);

  const { status, page, limit } = req.query as unknown as {
    status?: ApplicationStatus;
    page: number;
    limit: number;
  };

  const filter = { job: job._id, ...(status ? { status } : {}) };

  const [applications, total] = await Promise.all([
    Application.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('applicant', 'name email headline location skills experienceYears')
      .lean(),
    Application.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: applications,
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  });
});

/** PATCH /api/applications/:id/status — recruiter advances or rejects a candidate. */
export const updateApplicationStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status, note } = req.body as { status: ApplicationStatus; note?: string };

  const application = await Application.findById(req.params.id).populate('job', 'postedBy title');
  if (!application) throw ApiError.notFound('Application not found');

  const job = application.job as unknown as { postedBy: { toString(): string }; title: string };
  assertOwnsJob(job.postedBy.toString(), req);

  const allowed = STATUS_TRANSITIONS[application.status];
  if (!allowed.includes(status)) {
    throw ApiError.badRequest(
      allowed.length === 0
        ? `This application is already ${application.status} and cannot be changed`
        : `Cannot move an application from ${application.status} to ${status}. Allowed: ${allowed.join(', ')}`,
    );
  }

  application.status = status;
  application.history.push({ status, at: new Date(), note });
  await application.save();

  res.json({ success: true, data: application });
});

/** DELETE /api/applications/:id — candidate withdraws their own application. */
export const withdrawApplication = asyncHandler(async (req: Request, res: Response) => {
  const application = await Application.findById(req.params.id);
  if (!application) throw ApiError.notFound('Application not found');

  if (application.applicant.toString() !== req.user!.id) {
    throw ApiError.forbidden('You can only withdraw your own applications');
  }
  if (application.status === 'offered') {
    throw ApiError.badRequest('You cannot withdraw an application that has an offer');
  }

  await application.deleteOne();
  // Keep the denormalised counter honest, and floored at zero.
  await Job.updateOne(
    { _id: application.job, applicantCount: { $gt: 0 } },
    { $inc: { applicantCount: -1 } },
  );

  res.json({ success: true, message: 'Application withdrawn' });
});

/** GET /api/applications/:id/resume — sends the resume to the owner or the recruiter. */
export const downloadResume = asyncHandler(async (req: Request, res: Response) => {
  // The binary is select:false, so ask for it explicitly on this route only.
  const application = await Application.findById(req.params.id)
    .select('+resume.data')
    .populate('job', 'postedBy');
  if (!application) throw ApiError.notFound('Application not found');

  const job = application.job as unknown as { postedBy: { toString(): string } };
  const isApplicant = application.applicant.toString() === req.user!.id;
  const isRecruiter = job.postedBy.toString() === req.user!.id;
  if (!isApplicant && !isRecruiter && req.user!.role !== 'admin') {
    throw ApiError.forbidden('You do not have access to this resume');
  }

  if (!application.resume?.data) throw ApiError.notFound('Resume is no longer available');

  res.setHeader('Content-Type', application.resume.contentType);
  res.setHeader('Content-Length', application.resume.size);
  // JSON.stringify quotes the name and escapes anything awkward inside it.
  res.setHeader(
    'Content-Disposition',
    `attachment; filename=${JSON.stringify(application.resume.filename)}`,
  );
  res.send(application.resume.data);
});

function assertOwnsJob(ownerId: string, req: Request): void {
  if (ownerId !== req.user!.id && req.user!.role !== 'admin') {
    throw ApiError.forbidden('You can only manage applications for jobs you posted');
  }
}
