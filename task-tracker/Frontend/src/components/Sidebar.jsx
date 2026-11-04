import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiFolder,
  FiHome,
  FiLogOut,
  FiTrash2,
  FiCheckCircle,
} from "react-icons/fi";
import { toast } from "react-toastify";

import api from "../helpers/api";
import { removeToken } from "../utils/auth";

const Sidebar = ({ projects = [], setProjects }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleDeleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/projects/${id}`);

      setProjects((prev) => prev.filter((project) => project._id !== id));
      toast.success("Project deleted.");

      window.dispatchEvent(new Event("project-updated"));

      if (location.pathname.includes(id)) {
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete project.");
    }
  };

  const handleLogout = () => {
    removeToken();
    navigate("/", { replace: true });
  };

  return (
    <>
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-slate-200 bg-white/85 p-4 backdrop-blur-xl md:flex md:flex-col">
      <div className="mb-8 flex items-center gap-3 rounded-2xl bg-slate-950 p-3 text-white">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-500 text-lg font-black">
          ✓
        </div>

        <div>
          <h1 className="text-lg font-black tracking-tight">TaskFlow</h1>
          <p className="text-xs text-slate-400">Notion-style workspace</p>
        </div>
      </div>

      <nav className="space-y-1">
        <Link
          to="/dashboard"
          className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
            isActive("/dashboard")
              ? "bg-indigo-50 text-indigo-700"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <FiHome />
          Dashboard
        </Link>

        <div className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-600">
          <FiCheckCircle />
          Tasks
        </div>
      </nav>

      <div className="mt-8 min-h-0 flex-1">
        <div className="mb-3 flex items-center justify-between px-2">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
            Projects
          </p>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-500">
            {projects.length}
          </span>
        </div>

        <div className="max-h-[calc(100vh-260px)] space-y-1 overflow-y-auto pr-1">
          {projects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
              No projects yet. Create your first project from the top bar.
            </div>
          ) : (
            projects.map((project) => (
              <div
                key={project._id}
                className={`group flex items-center gap-2 rounded-2xl px-3 py-2 transition ${
                  location.pathname === `/tasks/${project._id}`
                    ? "bg-slate-100"
                    : "hover:bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => navigate(`/tasks/${project._id}`)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                    <FiFolder />
                  </span>

                  <span className="truncate text-sm font-semibold text-slate-700">
                    {project.name}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteProject(project._id)}
                  className="grid h-8 w-8 place-items-center rounded-xl text-slate-300 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
                  title="Delete project"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
      >
        <FiLogOut />
        Logout
      </button>
    </aside>
    <nav className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-around rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-xl backdrop-blur md:hidden">
      <Link to="/dashboard" className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-xs font-bold ${isActive("/dashboard") ? "bg-indigo-50 text-indigo-700" : "text-slate-500"}`}>
        <FiHome className="text-lg" /> Home
      </Link>
      <button type="button" onClick={handleLogout} className="flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-xs font-bold text-slate-500">
        <FiLogOut className="text-lg" /> Logout
      </button>
    </nav>
    </>
  );
};

export default Sidebar;
