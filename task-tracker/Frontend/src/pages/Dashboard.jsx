import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { FaFolderOpen } from "react-icons/fa";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import api from "../helpers/api";

const weekStart = (value) => {
  const date = new Date(value);
  const day = date.getDay();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - (day === 0 ? 6 : day - 1));
  return date;
};

const Dashboard = ({ projects = [] }) => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    api.get("/tasks/overview/all").then((response) => setTasks(response.data)).catch(() => setTasks([]));
  }, [projects]);

  const weeks = useMemo(() => {
    const groups = tasks.reduce((result, task) => {
      const start = weekStart(task.dueDate || task.createdAt);
      const key = start.toISOString().slice(0, 10);
      if (!result[key]) result[key] = { start, tasks: [] };
      result[key].tasks.push(task);
      return result;
    }, {});
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [tasks]);

  return <div className="mx-auto w-full max-w-5xl space-y-10 py-4 md:py-8">
    <section>
      <p className="text-sm font-black uppercase tracking-[0.18em] text-indigo-600">Weekly overview</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Your task progress</h1>
      <p className="mt-2 text-sm text-slate-500">Weeks run from Monday through Sunday.</p>
      <div className="mt-6 space-y-3">
        {weeks.length ? weeks.map(([key, group]) => {
          const end = new Date(group.start); end.setDate(end.getDate() + 6);
          const completed = group.tasks.filter((task) => task.status === "Done").length;
          const open = group.tasks.length - completed;
          const isOpen = Boolean(expanded[key]);
          return <article key={key} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <button onClick={() => setExpanded((value) => ({ ...value, [key]: !value[key] }))} className="flex w-full items-center gap-4 p-5 text-left">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">{isOpen ? <FiChevronDown /> : <FiChevronRight />}</span>
              <span className="min-w-0 flex-1 font-black text-slate-900">{group.start.toLocaleDateString("en", { month: "short", day: "numeric" })} – {end.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</span>
              <span className="text-right text-xs font-black"><span className="block text-amber-600">{open} open</span><span className="mt-1 block text-emerald-600">{completed} completed</span></span>
            </button>
            {isOpen && <div className="divide-y divide-slate-100 border-t border-slate-100 bg-slate-50/60 px-5">
              {group.tasks.map((task) => <button key={task._id} onClick={() => navigate(`/tasks/${task.project?._id}`)} className="flex w-full items-center justify-between gap-4 py-4 text-left">
                <span><span className="block text-sm font-bold text-slate-800">{task.title}</span><span className="mt-1 block text-xs text-slate-400">{task.project?.name}</span></span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${task.status === "Done" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{task.status}</span>
              </button>)}
            </div>}
          </article>;
        }) : <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">No scheduled tasks yet. Open a project and add your first task.</div>}
      </div>
    </section>

    <section>
      <h2 className="text-2xl font-black text-slate-950">Projects</h2>
      <p className="mt-1 text-sm text-slate-500">Choose a project to manage its tasks.</p>
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.length ? projects.map((project) => <button key={project._id} onClick={() => navigate(`/tasks/${project._id}`)} className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
          <div className="flex items-center justify-between"><h3 className="truncate text-xl font-semibold">{project.name}</h3><FaFolderOpen className="text-indigo-300 group-hover:text-indigo-600" /></div>
          <p className="mt-2 text-sm text-slate-500">Created {moment(project.createdAt).fromNow()}</p><p className="mt-2 text-xs font-semibold text-indigo-500">Open project →</p>
        </button>) : <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 md:col-span-2">No projects yet. Use “New Project” to get started.</div>}
      </div>
    </section>
  </div>;
};

export default Dashboard;
