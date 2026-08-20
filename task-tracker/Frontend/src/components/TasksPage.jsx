import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiEdit3,
  FiPlus,
  FiSearch,
} from "react-icons/fi";
import { toast } from "react-toastify";

import api from "../helpers/api";
import TaskCard from "./TaskCard";

const STATUS_COLUMNS = ["Todo", "In Progress", "Done"];

const TasksPage = () => {
  const { id: projectId } = useParams();
  const navigate = useNavigate();

  const [projectName, setProjectName] = useState("");
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "Todo",
  });
  const [editTask, setEditTask] = useState(null);

  const fetchProjectName = async () => {
    try {
      const res = await api.get("/projects");
      const found = res.data.find((project) => project._id === projectId);

      if (!found) {
        toast.info("Project was deleted or not found.");
        navigate("/dashboard");
        return;
      }

      setProjectName(found.name);
    } catch (error) {
      toast.error("Failed to fetch project info.");
      navigate("/dashboard");
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await api.get(`/tasks/${projectId}`);
      setTasks(res.data);
    } catch (error) {
      toast.error("Failed to load tasks.");
    }
  };

  useEffect(() => {
    fetchProjectName();
    fetchTasks();
  }, [projectId]);

  const handleCreateTask = async () => {
    const title = newTask.title.trim();

    if (!title) {
      toast.warn("Task title is required.");
      return;
    }

    try {
      const res = await api.post("/tasks", {
        title,
        description: newTask.description.trim(),
        status: newTask.status,
        projectId,
      });

      setTasks((prev) => [...prev, res.data]);
      setNewTask({ title: "", description: "", status: "Todo" });

      toast.success("Task added.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task.");
    }
  };

  const handleDeleteTask = async (id) => {
    const confirmDelete = window.confirm("Delete this task?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task._id !== id));
      toast.success("Task deleted.");
    } catch (error) {
      toast.error("Failed to delete task.");
    }
  };

  const handleEditSave = async () => {
    if (!editTask?.title?.trim()) {
      toast.warn("Task title is required.");
      return;
    }

    try {
      const res = await api.put(`/tasks/${editTask._id}`, {
        ...editTask,
        title: editTask.title.trim(),
        description: editTask.description?.trim() || "",
      });

      setTasks((prev) =>
        prev.map((task) => (task._id === res.data._id ? res.data : task))
      );

      setEditTask(null);
      toast.success("Task updated.");
    } catch (error) {
      toast.error("Failed to update task.");
    }
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      const res = await api.put(`/tasks/${task._id}`, {
        ...task,
        status: newStatus,
      });

      setTasks((prev) =>
        prev.map((item) => (item._id === res.data._id ? res.data : item))
      );
    } catch (error) {
      toast.error("Failed to update task status.");
    }
  };

  const filteredTasks = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    if (!keyword) return tasks;

    return tasks.filter((task) => {
      return (
        task.title?.toLowerCase().includes(keyword) ||
        task.description?.toLowerCase().includes(keyword)
      );
    });
  }, [tasks, searchTerm]);

  const groupedTasks = useMemo(() => {
    return STATUS_COLUMNS.reduce((acc, status) => {
      acc[status] = filteredTasks.filter((task) => task.status === status);
      return acc;
    }, {});
  }, [filteredTasks]);

  const stats = {
    total: tasks.length,
    todo: tasks.filter((task) => task.status === "Todo").length,
    progress: tasks.filter((task) => task.status === "In Progress").length,
    done: tasks.filter((task) => task.status === "Done").length,
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-indigo-600"
          >
            <FiArrowLeft />
            Back to dashboard
          </button>

          <p className="text-sm font-black uppercase tracking-[0.18em] text-indigo-600">
            Project workspace
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950">
            {projectName || "Project"}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            Organize tasks by status and move work from planning to completion.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            Completion
          </p>
          <p className="mt-1 text-2xl font-black text-slate-950">
            {stats.total ? Math.round((stats.done / stats.total) * 100) : 0}%
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Total Tasks</p>
          <p className="mt-3 text-3xl font-black text-slate-950">
            {stats.total}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Todo</p>
          <p className="mt-3 text-3xl font-black text-slate-950">
            {stats.todo}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">In Progress</p>
          <p className="mt-3 text-3xl font-black text-amber-600">
            {stats.progress}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-slate-500">Done</p>
          <p className="mt-3 text-3xl font-black text-emerald-600">
            {stats.done}
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_1.2fr_180px_120px]">
          <input
            type="text"
            placeholder="Task title *"
            value={newTask.title}
            onChange={(e) =>
              setNewTask((prev) => ({ ...prev, title: e.target.value }))
            }
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />

          <input
            type="text"
            placeholder="Description"
            value={newTask.description}
            onChange={(e) =>
              setNewTask((prev) => ({
                ...prev,
                description: e.target.value,
              }))
            }
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />

          <select
            value={newTask.status}
            onChange={(e) =>
              setNewTask((prev) => ({ ...prev, status: e.target.value }))
            }
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <button
            type="button"
            onClick={handleCreateTask}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            <FiPlus />
            Add
          </button>
        </div>
      </section>

      <section className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <FiSearch className="text-slate-400" />
        <input
          type="search"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400"
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {STATUS_COLUMNS.map((status) => (
          <div
            key={status}
            className="min-h-[340px] rounded-3xl border border-slate-200 bg-slate-100/70 p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-wide text-slate-700">
                {status === "Done" ? <FiCheckCircle /> : <FiClock />}
                {status}
              </h2>

              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-black text-slate-500">
                {groupedTasks[status]?.length || 0}
              </span>
            </div>

            <div className="space-y-3">
              {groupedTasks[status]?.length ? (
                groupedTasks[status].map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={() => setEditTask(task)}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleStatusChange}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 text-center text-sm text-slate-400">
                  No tasks here.
                </div>
              )}
            </div>
          </div>
        ))}
      </section>

      {editTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                <FiEdit3 />
              </div>

              <div>
                <h2 className="text-lg font-black text-slate-950">
                  Edit task
                </h2>
                <p className="text-sm text-slate-500">
                  Update task details and status.
                </p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-bold text-slate-700">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={editTask.title}
              onChange={(e) =>
                setEditTask((prev) => ({ ...prev, title: e.target.value }))
              }
              className="mb-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            />

            <label className="mb-2 block text-sm font-bold text-slate-700">
              Description
            </label>
            <textarea
              value={editTask.description || ""}
              onChange={(e) =>
                setEditTask((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              className="mb-4 min-h-28 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            />

            <label className="mb-2 block text-sm font-bold text-slate-700">
              Status
            </label>
            <select
              value={editTask.status}
              onChange={(e) =>
                setEditTask((prev) => ({ ...prev, status: e.target.value }))
              }
              className="mb-5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditTask(null)}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleEditSave}
                className="rounded-2xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700"
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;