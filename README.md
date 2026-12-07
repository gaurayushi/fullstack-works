# Web UI Projects

A collection of web projects by **Ayushi Gaur**, including a job portal and applicant tracking system, a full-stack task manager, an ecommerce frontend, and a personal developer portfolio.

## Live Projects

| Project | Description | Live Demo | Source |
| --- | --- | --- | --- |
| JobNest | Full-stack job portal where candidates apply for jobs and recruiters manage their hiring pipeline. | — | [View code](https://github.com/gaurayushi/Web-Ui/tree/main/JobNest) |
| Task Tracker | Full-stack project and task management application with secure authentication and Google sign-in. | [Open Task Tracker](https://web-ui-one-tau.vercel.app/) | [View code](https://github.com/gaurayushi/Web-Ui/tree/main/task-tracker) |
| Developer Portfolio | Personal portfolio showcasing projects, skills, experience, and contact information. | [Open Portfolio](https://ayushi-gaur-portfolio.vercel.app/) | [View code](https://github.com/gaurayushi/Web-Ui/tree/main/portfolio) |
| Rabito | Responsive fashion ecommerce frontend with product browsing, cart, and checkout flows. | — | [View code](https://github.com/gaurayushi/Web-Ui/tree/main/Rabito/frontend) |

## JobNest

JobNest is a job portal and applicant tracking system built with TypeScript across the frontend and backend.

### Features

- **Candidates** can search and filter jobs, save listings, apply with a resume, and track application status.
- **Recruiters** can post and manage jobs, review applications, download resumes, and move candidates through hiring stages.
- **Dashboards** show candidates their application activity and recruiters their hiring pipeline and application trends.

### Tech Stack

- **Language** — TypeScript
- **Frontend** — React, Vite, and Tailwind CSS
- **Backend** — Node.js and Express
- **Database** — MongoDB with Mongoose

### Run Locally

See the [JobNest setup instructions](JobNest/README.md#running-it-locally) for prerequisites, environment variables, and startup commands.

## Task Tracker

Task Tracker is a full-stack application for organizing projects and their tasks. Users can create an account, sign in with email and password or Google, create projects, add tasks, update progress, and manage their workflow from a responsive dashboard.

### Features

- Email/password registration and login
- Google authentication with Firebase
- JWT-protected API routes
- Project creation and management
- Task creation, updates, status tracking, and deletion
- Responsive dashboard and user feedback notifications
- Persistent MongoDB storage

### Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB
- **Authentication:** JWT, bcrypt, Firebase Authentication, Firebase Admin
- **Deployment:** Vercel (frontend), Render (backend), Firebase (Google authentication)

### Architecture

```text
React/Vite frontend (Vercel)
        │
        │ REST API
        ▼
Node/Express backend (Render)
        ├── MongoDB — application data
        └── Firebase Admin — Google token verification
```

### Run Locally

1. Install the frontend dependencies and copy `task-tracker/Frontend/.env.example` to `.env` with your API and Firebase web configuration.

   ```bash
   cd task-tracker/Frontend
   npm install
   npm run dev
   ```

2. In another terminal, install and start the backend. Create `task-tracker/backend/.env` with `MONGO_URL`, `JWT_SECRET`, `FIREBASE_PROJECT_ID`, and `FRONTENDS`.

   ```bash
   cd task-tracker/backend
   npm install
   npm run dev
   ```

## Developer Portfolio

A responsive personal portfolio built to present Ayushi's professional experience, technical skills, featured work, resume, and contact links.

### Tech Stack

- Next.js 14 and React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- React Three Fiber and Three.js
- Vercel deployment

### Run Locally

```bash
cd portfolio
npm install
npm run dev
```

## Rabito

A modern ecommerce frontend for browsing fashion collections, viewing products, managing a cart, and completing a checkout flow.

### Tech Stack

- React 19 and Vite
- Tailwind CSS
- React Router
- Framer Motion
- PayPal React SDK

### Run Locally

```bash
cd Rabito/frontend
npm install
npm run dev
```

## Repository Structure

```text
Web-Ui/
├── JobNest/            # MERN job portal and applicant tracking system
├── task-tracker/
│   ├── Frontend/       # React and Vite client
│   └── backend/        # Express REST API
├── portfolio/          # Next.js developer portfolio
└── Rabito/frontend/    # React ecommerce frontend
```

## Author

**Ayushi Gaur**

- [GitHub](https://github.com/gaurayushi)
- [Portfolio](https://ayushi-gaur-portfolio.vercel.app/)
