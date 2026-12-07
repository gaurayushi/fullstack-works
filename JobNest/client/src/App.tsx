import { Link, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Wordmark } from './components/Logo';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Jobs } from './pages/Jobs';
import { JobDetail } from './pages/JobDetail';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { CandidateDashboard } from './pages/CandidateDashboard';
import { MyApplications } from './pages/MyApplications';
import { SavedJobs } from './pages/SavedJobs';
import { RecruiterDashboard } from './pages/RecruiterDashboard';
import { RecruiterJobs } from './pages/RecruiterJobs';
import { JobForm } from './pages/JobForm';
import { JobApplicants } from './pages/JobApplicants';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Any signed-in user */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Candidates only */}
          <Route element={<ProtectedRoute roles={['candidate']} />}>
            <Route path="/dashboard" element={<CandidateDashboard />} />
            <Route path="/applications" element={<MyApplications />} />
            <Route path="/saved" element={<SavedJobs />} />
          </Route>

          {/* Recruiters and admins */}
          <Route element={<ProtectedRoute roles={['recruiter', 'admin']} />}>
            <Route path="/recruiter" element={<RecruiterDashboard />} />
            <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
            <Route path="/recruiter/jobs/new" element={<JobForm />} />
            <Route path="/recruiter/jobs/:id/edit" element={<JobForm />} />
            <Route path="/recruiter/jobs/:id/applicants" element={<JobApplicants />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-md">
              <Wordmark size="sm" />
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                A job portal and applicant tracking system built with MongoDB, Express, React and
                Node.js. Full-text job search, role-based access, a validated application pipeline,
                and dashboards backed by MongoDB aggregations.
              </p>
            </div>

            <div className="text-sm">
              <p className="font-medium text-slate-900">Built by Ayushi gaur</p>
              <ul className="mt-3 space-y-1.5 text-slate-500">
                <li>
                  <a
                    className="hover:text-brand-700 hover:underline"
                    href="https://github.com/gaurayushi"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-brand-700 hover:underline"
                    href="https://www.linkedin.com/in/ayushi-gaur-72a060299/"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-brand-700 hover:underline"
                    href=""
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Source code
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/*
            These listings are sample data. Saying so plainly costs one line and
            stops a real job seeker from spending time applying to a vacancy
            that does not exist.
          */}
          <p className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-400">
            Portfolio demo · Companies, roles and applicants shown here are fictional sample data,
            not real vacancies.
          </p>
        </div>
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-5xl font-bold text-slate-300">404</h1>
      <p className="mt-4 text-slate-600">We couldn&apos;t find that page.</p>
      <Link to="/" className="btn-primary mt-6">
        Go home
      </Link>
    </div>
  );
}
