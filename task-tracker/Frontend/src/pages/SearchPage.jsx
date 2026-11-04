import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiEdit3, FiEye, FiSearch, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";
import api from "../helpers/api";

const priorityStyles = {
  Low: "bg-sky-50 text-sky-700",
  Medium: "bg-amber-50 text-amber-700",
  High: "bg-rose-50 text-rose-700",
};

const SearchPage = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const [input, setInput] = useState(query);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setInput(query);
    if (!query.trim()) {
      setResults([]);
      return;
    }
    let active = true;
    setLoading(true);
    api.get("/tasks/search/all", { params: { q: query } })
      .then((response) => active && setResults(response.data))
      .catch(() => toast.error("Could not search tasks."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [query]);

  const submitSearch = (event) => {
    event.preventDefault();
    const keyword = input.trim();
    if (keyword) setParams({ q: keyword });
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${taskId}`);
      setResults((items) => items.filter((item) => item._id !== taskId));
      toast.success("Task deleted.");
    } catch {
      toast.error("Failed to delete task.");
    }
  };

  return <div className="mx-auto w-full max-w-5xl space-y-6">
    <header>
      <p className="text-sm font-black uppercase tracking-[0.18em] text-indigo-600">Task search</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Find tasks across projects</h1>
      <p className="mt-2 text-sm text-slate-500">Search titles and descriptions, then view, edit, or delete a result.</p>
    </header>

    <form onSubmit={submitSearch} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <FiSearch className="text-slate-400" />
      <input autoFocus type="search" aria-label="Search task titles and descriptions" value={input}
        onChange={(event) => setInput(event.target.value)} placeholder="Enter a title or description..."
        className="min-w-0 flex-1 bg-transparent text-sm text-slate-700" />
      <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white">Search</button>
    </form>

    <p className="text-sm font-semibold text-slate-500">{loading ? "Searching…" : `${results.length} result${results.length === 1 ? "" : "s"}${query ? ` for “${query}”` : ""}`}</p>

    <section className="grid gap-4 sm:grid-cols-2">
      {!loading && results.map((task) => <article key={task._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0"><h2 className="font-black text-slate-900">{task.title}</h2>
            <p className="mt-1 text-xs font-bold text-indigo-500">{task.project?.name || "Project"}</p></div>
          <span className={`rounded-full px-2.5 py-1 text-xs font-black ${priorityStyles[task.priority] || priorityStyles.Medium}`}>{task.priority || "Medium"}</span>
        </div>
        <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">{task.description || "No description"}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <span className="text-xs font-bold text-slate-500">{task.status} · {task.dueDate ? new Date(task.dueDate).toLocaleString() : "Unscheduled"}</span>
          <div className="flex gap-1">
            <button onClick={() => navigate(`/tasks/${task.project?._id}`)} title="View task" className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 hover:bg-slate-100"><FiEye /></button>
            <button onClick={() => navigate(`/tasks/${task.project?._id}?edit=${task._id}`)} title="Edit task" className="grid h-9 w-9 place-items-center rounded-xl text-indigo-600 hover:bg-indigo-50"><FiEdit3 /></button>
            <button onClick={() => deleteTask(task._id)} title="Delete task" className="grid h-9 w-9 place-items-center rounded-xl text-rose-600 hover:bg-rose-50"><FiTrash2 /></button>
          </div>
        </div>
      </article>)}
    </section>

    {!loading && query && results.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">No tasks matched that keyword.</div>}
  </div>;
};

export default SearchPage;
