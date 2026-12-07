/**
 * Populates the database with a demo dataset that is large and varied enough
 * for the dashboards, search, filters and pagination to be worth looking at.
 *
 *   npm run seed           # wipes and reseeds
 *
 * Companies and candidates here are invented. They are deliberately not real
 * organisations: these are sample listings, and attaching them to a real
 * employer's name would misrepresent that employer and could send a job
 * seeker chasing a vacancy that does not exist.
 *
 * Every account uses the password "Password123" so the app is easy to demo.
 */
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from './config/db.js';
import { User } from './models/User.js';
import { Job, type JobType, type WorkMode } from './models/Job.js';
import { Application, type ApplicationStatus } from './models/Application.js';
import { SavedJob } from './models/SavedJob.js';

const PASSWORD = 'Password123';

/**
 * Deterministic PRNG so every seed run produces the same dataset — a demo
 * that reshuffles itself on each deploy is harder to screenshot and discuss.
 */
let seedState = 20260816;
function rand(): number {
  seedState = (seedState * 1664525 + 1013904223) % 4294967296;
  return seedState / 4294967296;
}
const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)];
const randInt = (min: number, max: number) => min + Math.floor(rand() * (max - min + 1));

/** A small but genuinely valid PDF, so demo resumes actually open. */
function samplePdf(name: string, headline: string): Buffer {
  const lines = [
    `${name}`,
    `${headline}`,
    '',
    'This is sample resume content generated for the JobNest demo.',
  ];
  const body = lines
    .map((line, i) => `BT /F1 ${i === 0 ? 20 : 12} Tf 60 ${740 - i * 26} Td (${line.replace(/[()\\]/g, '')}) Tj ET`)
    .join('\n');

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
    `<< /Length ${body.length} >>\nstream\n${body}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  objects.forEach((obj, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(pdf, 'latin1');
}

// ── Invented companies, each with a recruiter who posts for them ────────────

const COMPANIES = [
  { name: 'Quillspan Systems', recruiter: 'Priya Nair', email: 'test@gmail.com', blurb: 'a developer-tools company building CI infrastructure for mid-size engineering teams' },
  { name: 'Payloom', recruiter: 'Rahul Mehta', email: 'rahul@payloom.example', blurb: 'a payments platform processing recurring billing for subscription businesses' },
  { name: 'Vantabridge', recruiter: 'Ananya Rao', email: 'ananya@vantabridge.example', blurb: 'a managed-hosting provider helping teams migrate off legacy infrastructure' },
  { name: 'Tessral Analytics', recruiter: 'Vikram Shetty', email: 'vikram@tessral.example', blurb: 'a product-analytics company turning event streams into decisions' },
  { name: 'Halvora Health', recruiter: 'Fatima Sheikh', email: 'fatima@halvora.example', blurb: 'a clinical-software company building scheduling tools for hospital networks' },
] as const;

const CITIES = ['Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai', 'Visakhapatnam', 'Gurugram', 'Remote'] as const;

interface Role {
  title: string;
  type: JobType;
  skills: string[];
  expMin: number;
  band: [number, number];
  summary: string;
  duties: string[];
  wants: string[];
}

const ROLES: Role[] = [
  {
    title: 'Full Stack Developer (MERN)',
    type: 'full-time', skills: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript'], expMin: 1, band: [800000, 1400000],
    summary: 'Own features end to end across a React frontend and a Node/Express API.',
    duties: ['Design and ship REST endpoints, from schema through to the UI that consumes them', 'Model data in MongoDB and add the indexes that keep queries fast as collections grow', 'Review pull requests and keep the test suite meaningful'],
    wants: ['Comfortable in both JavaScript on the server and in the browser', 'Has shipped something real — a personal project counts', 'Can explain a trade-off they made and why'],
  },
  {
    title: 'Frontend Engineer — React',
    type: 'full-time', skills: ['React', 'TypeScript', 'CSS', 'Testing Library'], expMin: 2, band: [900000, 1600000],
    summary: 'Own the component library and design system behind our customer dashboard.',
    duties: ['Build accessible, responsive interfaces alongside design', 'Drive frontend performance — bundle size, render cost, perceived latency', 'Grow the shared component library other teams build on'],
    wants: ['Strong React fundamentals, not just framework familiarity', 'Cares about accessibility and keyboard navigation', 'Comfortable writing component tests'],
  },
  {
    title: 'Backend Developer Intern',
    type: 'internship', skills: ['Node.js', 'Express', 'MongoDB', 'Git'], expMin: 0, band: [300000, 480000],
    summary: 'A six-month internship working on our core API alongside senior engineers.',
    duties: ['Write and test Express route handlers', 'Add database indexes and measure the difference', 'Help raise test coverage in the areas you touch'],
    wants: ['Final-year student or recent graduate', 'Has built something outside of coursework', 'Curious about how production systems are maintained, not just written'],
  },
  {
    title: 'Node.js Backend Engineer',
    type: 'full-time', skills: ['Node.js', 'Express', 'MongoDB', 'Redis'], expMin: 3, band: [1400000, 2400000],
    summary: 'Design and scale the APIs behind our core product.',
    duties: ['Work on idempotency, retries, rate limiting and observability', 'Own service reliability, including on-call for what you build', 'Profile and fix the slow paths'],
    wants: ['Has operated a service in production, not only written one', 'Understands why a retry without idempotency is dangerous', 'Comfortable reading a flamegraph'],
  },
  {
    title: 'Junior MERN Developer',
    type: 'full-time', skills: ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript'], expMin: 0, band: [400000, 700000],
    summary: 'An entry-level role for someone with a portfolio of real projects.',
    duties: ['Start by fixing bugs and shipping small features', 'Pair with senior engineers on larger changes', 'Grow into owning a service of your own'],
    wants: ['A portfolio we can actually open and click through', 'Solid grasp of HTTP, JSON and asynchronous JavaScript', 'Asks questions early rather than guessing'],
  },
  {
    title: 'Software Engineer — Platform',
    type: 'full-time', skills: ['Node.js', 'Docker', 'AWS', 'CI/CD'], expMin: 3, band: [1200000, 2200000],
    summary: 'Build the internal tooling and CI infrastructure the rest of engineering depends on.',
    duties: ['Cut build and deploy times', 'Own the container and release pipeline', 'Make the paved path the easy path for other teams'],
    wants: ['Strong systems fundamentals over specific framework experience', 'Enjoys removing friction for other engineers', 'Comfortable in a terminal'],
  },
  {
    title: 'React Native Developer',
    type: 'contract', skills: ['React Native', 'TypeScript', 'REST APIs'], expMin: 2, band: [1000000, 1800000],
    summary: 'Build our cross-platform mobile app from the ground up.',
    duties: ['Share business logic with the web client where it makes sense', 'Own the release pipeline for both app stores', 'Handle offline behaviour and flaky connectivity'],
    wants: ['Has shipped an app to at least one store', 'Understands the native layer well enough to debug into it', 'Comfortable owning releases'],
  },
  {
    title: 'QA Automation Engineer',
    type: 'full-time', skills: ['Playwright', 'JavaScript', 'CI/CD'], expMin: 2, band: [700000, 1300000],
    summary: 'Own our end-to-end test suite and the quality gates in CI.',
    duties: ['Write and maintain Playwright specs against real user journeys', 'Keep test data fixtures reliable', 'Work with developers so flaky tests get fixed, not retried'],
    wants: ['Treats flaky tests as bugs', 'Can write the application code, not only the tests', 'Good instincts about what is worth testing'],
  },
  {
    title: 'Web Developer Intern (Part-time)',
    type: 'part-time', skills: ['React', 'Express', 'HTML', 'CSS'], expMin: 0, band: [180000, 300000],
    summary: 'A part-time internship, around 20 hours a week, suited to a final-year student.',
    duties: ['Work on the marketing site and the internal admin panel', 'Convert designs into responsive, accessible pages', 'Fix small bugs across the stack'],
    wants: ['Currently studying, with time for roughly 20 hours a week', 'Knows HTML and CSS properly, not only a component library', 'Reliable about communication'],
  },
  {
    title: 'Senior Full Stack Engineer',
    type: 'full-time', skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'System Design'], expMin: 5, band: [2400000, 4000000],
    summary: 'Lead feature development across the stack and mentor a small team.',
    duties: ['Make architectural calls on data modelling, API design and deployment', 'Mentor three engineers through code review and pairing', 'Own the technical direction of one product area'],
    wants: ['Has led a project end to end, including the parts that went wrong', 'Can disagree with a design and explain why in writing', 'Wants to grow other engineers'],
  },
  {
    title: 'DevOps Engineer',
    type: 'full-time', skills: ['Kubernetes', 'Terraform', 'AWS', 'Linux'], expMin: 3, band: [1500000, 2600000],
    summary: 'Own the infrastructure our services run on.',
    duties: ['Manage Kubernetes clusters and the Terraform that describes them', 'Build monitoring and alerting people actually trust', 'Reduce cloud spend without reducing reliability'],
    wants: ['Comfortable being paged and calm when it happens', 'Writes infrastructure as code by default', 'Understands Linux beyond the happy path'],
  },
  {
    title: 'Data Engineer',
    type: 'full-time', skills: ['Python', 'SQL', 'Airflow', 'ETL'], expMin: 2, band: [1000000, 1900000],
    summary: 'Build the pipelines that move our event data where it needs to go.',
    duties: ['Own ingestion pipelines and their reliability', 'Model warehouse tables analysts can trust', 'Track and fix data-quality regressions'],
    wants: ['Strong SQL, beyond simple joins', 'Has debugged a pipeline that silently produced wrong numbers', 'Cares about correctness over throughput'],
  },
  {
    title: 'UI Engineer — Design Systems',
    type: 'full-time', skills: ['React', 'TypeScript', 'Tailwind CSS', 'Accessibility'], expMin: 2, band: [1000000, 1700000],
    summary: 'Sit between design and engineering, owning the shared UI layer.',
    duties: ['Turn design tokens into components teams reuse', 'Hold the line on accessibility across products', 'Document components so people use them correctly'],
    wants: ['Genuine CSS depth, including layout and stacking contexts', 'Has worked with designers as collaborators', 'Writes good documentation'],
  },
  {
    title: 'Associate Software Engineer (Fresher)',
    type: 'full-time', skills: ['JavaScript', 'Data Structures', 'Git', 'SQL'], expMin: 0, band: [450000, 750000],
    summary: 'A structured graduate programme with three months of mentored onboarding.',
    duties: ['Rotate through two teams in your first year', 'Ship production code from your first month, with review', 'Take part in a weekly engineering study group'],
    wants: ['Graduating this year or last', 'Solid data structures and algorithms fundamentals', 'Evidence you build things for your own reasons'],
  },
  {
    title: 'Technical Support Engineer',
    type: 'full-time', skills: ['SQL', 'Linux', 'REST APIs', 'Debugging'], expMin: 1, band: [500000, 900000],
    summary: 'Be the engineer customers reach when something is genuinely broken.',
    duties: ['Reproduce and diagnose customer-reported issues', 'Write the fix yourself when it is small enough', 'Turn recurring problems into product changes'],
    wants: ['Enjoys debugging other people\'s systems', 'Writes clearly under pressure', 'Comfortable reading logs and stack traces'],
  },
];

const CANDIDATES = [
  { name: 'Sneha Kulkarni', headline: 'Frontend engineer · React & TypeScript', location: 'Pune', skills: ['React', 'TypeScript', 'CSS', 'Next.js'], exp: 3 },
  { name: 'Karthik Iyer', headline: 'Backend developer · Node & Postgres', location: 'Bangalore', skills: ['Node.js', 'Express', 'PostgreSQL', 'Docker'], exp: 4 },
  { name: 'Divya Sharma', headline: 'MERN stack developer', location: 'Hyderabad', skills: ['MongoDB', 'Express', 'React', 'Node.js'], exp: 2 },
  { name: 'Arjun Menon', headline: 'Platform engineer · Kubernetes & AWS', location: 'Bangalore', skills: ['Kubernetes', 'AWS', 'Terraform', 'Linux'], exp: 5 },
  { name: 'Ritika Bose', headline: 'Final-year CSE student · full-stack projects', location: 'Chennai', skills: ['React', 'Node.js', 'MongoDB', 'JavaScript'], exp: 0 },
  { name: 'Mohammed Anas', headline: 'QA automation · Playwright & CI', location: 'Hyderabad', skills: ['Playwright', 'JavaScript', 'CI/CD'], exp: 3 },
  { name: 'Neha Verma', headline: 'Data engineer · Python & Airflow', location: 'Gurugram', skills: ['Python', 'SQL', 'Airflow', 'ETL'], exp: 3 },
  { name: 'Sandeep Reddy', headline: 'Mobile developer · React Native', location: 'Visakhapatnam', skills: ['React Native', 'TypeScript', 'REST APIs'], exp: 2 },
  { name: 'Aishwarya Pillai', headline: 'UI engineer · design systems & accessibility', location: 'Mumbai', skills: ['React', 'Tailwind CSS', 'Accessibility', 'TypeScript'], exp: 4 },
  { name: 'Rohan Deshpande', headline: 'Recent graduate · backend focus', location: 'Pune', skills: ['Java', 'SQL', 'Git', 'Data Structures'], exp: 0 },
  { name: 'Tanvi Joshi', headline: 'Full-stack developer · TypeScript everywhere', location: 'Bangalore', skills: ['TypeScript', 'React', 'Node.js', 'MongoDB'], exp: 3 },
  { name: 'Imran Qureshi', headline: 'Support engineer moving into backend', location: 'Chennai', skills: ['SQL', 'Linux', 'REST APIs', 'Debugging'], exp: 2 },
  { name: 'Meera Krishnan', headline: 'Senior engineer · distributed systems', location: 'Bangalore', skills: ['Node.js', 'AWS', 'System Design', 'MongoDB'], exp: 7 },
  { name: 'Aditya Rane', headline: 'Second-year student · learning full-stack', location: 'Mumbai', skills: ['JavaScript', 'HTML', 'CSS', 'React'], exp: 0 },
];

function buildDescription(role: Role, company: string, blurb: string): string {
  return [
    `${company} is ${blurb}. ${role.summary}`,
    '',
    "What you'll do",
    ...role.duties.map((d) => `• ${d}`),
    '',
    "What we're looking for",
    ...role.wants.map((w) => `• ${w}`),
    '',
    'How we hire',
    '• A 30-minute introductory call',
    '• A practical exercise you complete in your own time, capped at three hours',
    '• A technical discussion of that exercise, plus one systems conversation',
    '',
    'We review every application ourselves and reply either way.',
  ].join('\n');
}

function daysAgo(n: number, hourOffset = 0): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(9 + (hourOffset % 9), randInt(0, 59), 0, 0);
  return d;
}

/** Builds a plausible audit trail ending at the given status. */
function buildHistory(status: ApplicationStatus, appliedAt: Date) {
  const order: ApplicationStatus[] = ['applied', 'shortlisted', 'interview', 'offered'];
  const path: ApplicationStatus[] =
    status === 'rejected'
      ? ['applied', 'rejected']
      : order.slice(0, order.indexOf(status) + 1);

  const notes: Partial<Record<ApplicationStatus, string[]>> = {
    shortlisted: ['Strong portfolio, moving forward.', 'Relevant stack experience.', 'Good written communication.'],
    interview: ['Scheduled for the technical round.', 'Panel booked for later this week.'],
    offered: ['Offer approved and sent.', 'Strong across every round.'],
    rejected: ['Looking for more depth in this stack.', 'Went with a closer match on experience.', 'Strong candidate, but not for this role.'],
  };

  return path.map((s, i) => ({
    status: s,
    at: new Date(appliedAt.getTime() + i * 2 * 86_400_000),
    ...(notes[s] ? { note: pick(notes[s]!) } : {}),
  }));
}

async function seed() {
  await connectDB();
  console.log('[seed] clearing existing data');

  await Promise.all([
    User.deleteMany({}),
    Job.deleteMany({}),
    Application.deleteMany({}),
    SavedJob.deleteMany({}),
  ]);

  // create() rather than insertMany() so the pre-save hook hashes passwords.
  const recruiters = await User.create(
    COMPANIES.map((c) => ({
      name: c.recruiter,
      email: c.email,
      password: PASSWORD,
      role: 'recruiter' as const,
      company: c.name,
      location: pick(CITIES),
      headline: `Hiring for engineering at ${c.name}`,
    })),
  );

  const demoCandidate = await User.create({
    name: 'Abhinav Tarigoppula',
    email: 'ayushigaur@gmail.com',
    password: PASSWORD,
    role: 'candidate',
    headline: 'Full-stack developer · MERN, TypeScript',
    location: 'Visakhapatnam',
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'MongoDB', 'Express'],
    experienceYears: 1,
  });

  const candidates = [
    demoCandidate,
    ...(await User.create(
      CANDIDATES.map((c) => ({
        name: c.name,
        email: `${c.name.toLowerCase().replace(/[^a-z]+/g, '.')}@example.com`,
        password: PASSWORD,
        role: 'candidate' as const,
        headline: c.headline,
        location: c.location,
        skills: c.skills,
        experienceYears: c.exp,
      })),
    )),
  ];

  const admin = await User.create({
    name: 'Admin',
    email: 'admin@jobnest.dev',
    password: PASSWORD,
    role: 'admin',
  });

  console.log(`[seed] created ${recruiters.length + candidates.length + 1} users`);

  // Every company posts most roles, giving ~35 listings across 5 employers so
  // search, filters and pagination all have something to work with.
  const jobDocs: Record<string, unknown>[] = [];

  COMPANIES.forEach((company, ci) => {
    const recruiter = recruiters[ci];
    // Each company gets a different overlapping slice of the role list.
    const roles = ROLES.filter((_, ri) => (ri + ci) % 2 === 0 || ri % 5 === ci);

    for (const role of roles) {
      const spread = randInt(-80000, 140000);
      jobDocs.push({
        title: role.title,
        company: company.name,
        description: buildDescription(role, company.name, company.blurb),
        location: role.title.includes('Intern') ? pick(CITIES) : pick(CITIES),
        workMode: pick(['on-site', 'remote', 'hybrid'] as WorkMode[]),
        type: role.type,
        skills: role.skills,
        salaryMin: role.band[0] + spread,
        salaryMax: role.band[1] + spread,
        experienceMin: role.expMin,
        openings: randInt(1, 4),
        // A handful of older roles are closed, so the status filter is real.
        status: rand() < 0.12 ? 'closed' : 'open',
        postedBy: recruiter._id,
        // Placeholder; real dates are assigned after shuffling below.
        createdAt: null as unknown as Date,
      });
    }
  });

  // Interleave posting dates across employers. Assigning them company by
  // company put one employer's roles at the top of every "newest first" page,
  // which reads as generated data rather than a live board.
  const days = jobDocs.map((_, i) => Math.floor((i * 29) / (jobDocs.length - 1)));
  for (let i = days.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [days[i], days[j]] = [days[j], days[i]];
  }
  jobDocs.forEach((doc, i) => {
    doc.createdAt = daysAgo(days[i], i);
  });

  const jobs = await Job.create(jobDocs);
  console.log(`[seed] created ${jobs.length} jobs`);

  // ── Applications, spread across the last 30 days ──────────────────────────
  const openJobs = jobs.filter((j) => j.status === 'open');
  const statusPool: ApplicationStatus[] = [
    'applied', 'applied', 'applied', 'shortlisted', 'shortlisted', 'interview', 'offered', 'rejected', 'rejected',
  ];

  let applicationCount = 0;
  const taken = new Set<string>();

  for (const candidate of candidates) {
    const target = randInt(4, 9);
    for (let i = 0; i < target; i++) {
      const job = pick(openJobs);
      const key = `${job._id}-${candidate._id}`;
      // The unique (job, applicant) index would reject a repeat anyway.
      if (taken.has(key)) continue;
      taken.add(key);

      const appliedAt = daysAgo(randInt(0, 28), applicationCount);
      const status = pick(statusPool);
      const pdf = samplePdf(candidate.name, candidate.headline ?? 'Candidate');

      await Application.create({
        job: job._id,
        applicant: candidate._id,
        resume: {
          filename: `${candidate.name.toLowerCase().replace(/\s+/g, '-')}-resume.pdf`,
          contentType: 'application/pdf',
          size: pdf.length,
          data: pdf,
        },
        coverLetter:
          `I'm applying for the ${job.title} role at ${job.company}. ` +
          `My background is in ${(candidate.skills ?? []).slice(0, 3).join(', ')}, and the parts of this role ` +
          `around ${pick(job.skills).toLowerCase()} are what I most want to go deeper on. ` +
          `Happy to walk through my recent work whenever suits you.`,
        status,
        history: buildHistory(status, appliedAt),
        createdAt: appliedAt,
      });
      applicationCount++;
    }
  }

  // Recompute the denormalised counters from the applications actually created.
  const counts = await Application.aggregate<{ _id: mongoose.Types.ObjectId; count: number }>([
    { $group: { _id: '$job', count: { $sum: 1 } } },
  ]);
  await Promise.all(
    counts.map((c) => Job.updateOne({ _id: c._id }, { $set: { applicantCount: c.count } })),
  );
  console.log(`[seed] created ${applicationCount} applications`);

  const saved = openJobs.slice(0, 5).map((job) => ({ user: demoCandidate._id, job: job._id }));
  await SavedJob.create(saved);
  console.log(`[seed] saved ${saved.length} jobs for the demo candidate`);

  console.log(`
[seed] done. Log in with:

  Candidate   ${demoCandidate.email}   / ${PASSWORD}
  Recruiter   ${recruiters[0].email}   / ${PASSWORD}
  Admin       ${admin.email}       / ${PASSWORD}
`);

  await disconnectDB();
}

seed().catch(async (err) => {
  console.error('[seed] failed:', err);
  await disconnectDB().catch(() => {});
  process.exit(1);
});
