import multer from 'multer';
import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.js';

const ALLOWED_MIME = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

/**
 * Resumes are buffered in memory and then written into MongoDB by the
 * controller. Nothing touches the filesystem: serverless platforms give each
 * invocation a read-only, ephemeral disk, so a file saved during an upload
 * would not exist when someone later tries to download it.
 *
 * The size limit is what keeps "in memory" safe here — a request cannot
 * allocate more than MAX_UPLOAD_MB.
 */
export const uploadResume = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.MAX_UPLOAD_MB * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      return cb(ApiError.badRequest('Resume must be a PDF or Word document'));
    }
    cb(null, true);
  },
}).single('resume');
