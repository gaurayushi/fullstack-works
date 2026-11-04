import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCheck, FiPlus, FiSearch, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import api from "../helpers/api";
import { getUserFromToken } from "../utils/auth";
import profilePlaceholder from "../assets/profile.jpg";

const Navbar = ({ setProjects }) => {
  const navigate = useNavigate();
  const user = getUserFromToken();
  const [showInput, setShowInput] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const avatarSrc = user?.avatar?.trim() ? user.avatar : profilePlaceholder;
  const displayName = user?.name || user?.email || "User";

  const handleSearch = (event) => {
    event.preventDefault();
    const keyword = searchTerm.trim();
    if (keyword) navigate(`/search?q=${encodeURIComponent(keyword)}`);
  };

  const handleCreateProject = async () => {
    const name = projectName.trim();

    if (!name) {
      toast.warn("Project name is required.");
      return;
    }

    try {
      setIsCreating(true);
      const res = await api.post("/projects", { name });
      setProjects((prev) => [...prev, res.data]);
      setProjectName("");
      setShowInput(false);
      toast.success("Project created successfully.");
      window.dispatchEvent(new Event("project-updated"));
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create project.");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-5 py-4 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <form onSubmit={handleSearch} className="order-2 flex min-w-0 basis-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 md:order-1 md:basis-auto md:flex-1">
          <FiSearch className="text-slate-400" />
          <input
            type="search"
            aria-label="Search all tasks"
            placeholder="Search all tasks..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400"
          />
        </form>

        <div className="order-1 ml-auto flex items-center gap-2 md:order-2 md:gap-3">
          {showInput ? (
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <input
                type="text"
                placeholder="Project name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleCreateProject();
                  if (e.key === "Escape") {
                    setShowInput(false);
                    setProjectName("");
                  }
                }}
                className="w-44 bg-transparent px-2 text-sm text-slate-800 placeholder:text-slate-400"
                autoFocus
              />

              <button
                type="button"
                onClick={handleCreateProject}
                disabled={isCreating}
                className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:opacity-60"
                title="Create project"
              >
                <FiCheck />
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowInput(false);
                  setProjectName("");
                }}
                className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200"
                title="Cancel"
              >
                <FiX />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowInput(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <FiPlus />
              New Project
            </button>
          )}

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <img
              src={avatarSrc}
              alt={displayName}
              className="h-9 w-9 rounded-xl object-cover ring-1 ring-slate-200"
            />

            <div className="hidden sm:block">
              <p className="max-w-[140px] truncate text-sm font-bold text-slate-800">
                {displayName}
              </p>
              <p className="text-xs text-slate-400">Workspace member</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
