import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiChevronDown,
  FiChevronRight,
  FiEdit3,
  FiPlus,
  FiSearch,
} from "react-icons/fi";
import { toast } from "react-toastify";

import api from "../helpers/api";
import TaskCard from "./TaskCard";

const toDateTimeInput = (date = new Date(Date.now() + 60 * 60 * 1000)) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
};

const getWeekStart = (value) => {
  const date = new Date(value);
  const day = date.getDay();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - (day === 0 ? 6 : day - 1));
  return date;
};

const emptyTask = () => ({
  title: "",
  description: "",
  status: "Todo",
  dueDate: toDateTimeInput(),
  priority: "Medium",
});

const TasksPage = () => {
  const { id: projectId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [projectName, setProjectName] = useState("");
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newTask, setNewTask] = useState(emptyTask);
  const [editTask, setEditTask] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [expandedWeeks, setExpandedWeeks] = useState({});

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
    } catch {
      toast.error("Failed to fetch project info.");
      navigate("/dashboard");
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await api.get(`/tasks/${projectId}`);
      setTasks(res.data);
    } catch {
      toast.error("Failed to load tasks.");
    }
  };

  useEffect(() => {
    fetchProjectName();
    fetchTasks();
    // Project changes are the only trigger; the request helpers intentionally stay local.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  useEffect(() => {
    const editId = searchParams.get("edit");
    if (!editId || !tasks.length) return;
    const task = tasks.find((item) => item._id === editId);
    if (task) {
      setEditTask({
        ...task,
        dueDate: task.dueDate ? toDateTimeInput(new Date(task.dueDate)) : toDateTimeInput(),
        priority: task.priority || "Medium",
      });
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams, tasks]);

  const handleCreateTask = async () => {
    const title = newTask.title.trim();

    if (!title) {
      toast.warn("Task title is required.");
      return;
    }
    if (!newTask.dueDate) {
      toast.warn("Task date and time are required.");
      return;
    }

    try {
      const res = await api.post("/tasks", {
        title,
        description: newTask.description.trim(),
        status: newTask.status,
        dueDate: newTask.dueDate,
        priority: newTask.priority,
        projectId,
      });

      setTasks((prev) => [...prev, res.data]);
      setNewTask(emptyTask());
      setShowCreate(false);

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
    } catch {
      toast.error("Failed to delete task.");
    }
  };

  const handleEditSave = async () => {
    if (!editTask?.title?.trim()) {
      toast.warn("Task title is required.");
      return;
    }
    if (!editTask.dueDate) {
      toast.warn("Task date and time are required.");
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
    } catch {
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
    } catch {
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

  const weeklyGroups = useMemo(() => {
    const groups = filteredTasks.reduce((acc, task) => {
      const start = getWeekStart(task.dueDate || task.createdAt);
      const key = start.toISOString().slice(0, 10);
      if (!acc[key]) acc[key] = { start, tasks: [] };
      acc[key].tasks.push(task);
      return acc;
    }, {});
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filteredTasks]);

  const toggleWeek = (key) =>
    setExpandedWeeks((prev) => ({ ...prev, [key]: prev[key] === false ? true : false }));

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

      <section className="flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <FiSearch className="text-slate-400" />
          <input type="search" aria-label="Search tasks" placeholder="Search by title or description..." value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400" />
        </div>
        <button type="button" onClick={() => setShowCreate(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700">
          <FiPlus /> Add task
        </button>
      </section>

      <section className="space-y-4">
        {weeklyGroups.length ? weeklyGroups.map(([key, group]) => {
          const end = new Date(group.start); end.setDate(end.getDate() + 6);
          const done = group.tasks.filter((task) => task.status === "Done").length;
          const isExpanded = expandedWeeks[key] !== false;
          return <article key={key} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <button type="button" onClick={() => toggleWeek(key)} aria-expanded={isExpanded}
              className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-slate-50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
                {isExpanded ? <FiChevronDown /> : <FiChevronRight />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-black text-slate-900">
                  {group.start.toLocaleDateString("en", { month: "short", day: "numeric" })} – {end.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}
                </span>
                <span className="mt-1 block text-xs font-semibold text-slate-400">Monday to Sunday</span>
              </span>
              <span className="text-right text-xs font-bold text-slate-500">
                <span className="block text-amber-600">{group.tasks.length - done} open</span>
                <span className="mt-1 block text-emerald-600">{done} completed</span>
              </span>
            </button>
            {isExpanded && <div className="grid gap-3 border-t border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-2 xl:grid-cols-3">
              {group.tasks.map((task) => <TaskCard key={task._id} task={task} onEdit={() => setEditTask({
                ...task,
                dueDate: task.dueDate ? toDateTimeInput(new Date(task.dueDate)) : toDateTimeInput(),
                priority: task.priority || "Medium",
              })}
                onDelete={handleDeleteTask} onStatusChange={handleStatusChange} />)}
            </div>}
          </article>;
        }) : <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <FiCheckCircle className="mx-auto text-3xl text-indigo-300" />
          <h2 className="mt-3 font-black text-slate-800">{searchTerm ? "No matching tasks" : "Your week is clear"}</h2>
          <p className="mt-1 text-sm text-slate-500">{searchTerm ? "Try another keyword." : "Add a task to start planning your week."}</p>
        </div>}
      </section>

      {showCreate && (
        <TaskFormModal
          heading="Create task"
          subheading="Schedule work for a specific week."
          task={newTask}
          setTask={setNewTask}
          onCancel={() => { setShowCreate(false); setNewTask(emptyTask()); }}
          onSave={handleCreateTask}
          saveLabel="Create task"
        />
      )}

      {editTask && (
        <TaskFormModal heading="Edit task" subheading="Update details, schedule, or status."
          task={editTask}
          setTask={setEditTask} onCancel={() => setEditTask(null)} onSave={handleEditSave} saveLabel="Save changes" />
      )}
    </div>
  );
};

const TaskFormModal = ({ heading, subheading, task, setTask, onCancel, onSave, saveLabel }) => {
  const fieldClass = "mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
    <div role="dialog" aria-modal="true" aria-label={heading} className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><FiEdit3 /></div>
        <div><h2 className="text-lg font-black text-slate-950">{heading}</h2><p className="text-sm text-slate-500">{subheading}</p></div>
      </div>
      <label className="block text-sm font-bold text-slate-700">Title <span className="text-red-500">*</span>
        <input autoFocus type="text" value={task.title} onChange={(e) => setTask((prev) => ({ ...prev, title: e.target.value }))} className={fieldClass} />
      </label>
      <label className="mt-4 block text-sm font-bold text-slate-700">Description
        <textarea value={task.description || ""} onChange={(e) => setTask((prev) => ({ ...prev, description: e.target.value }))} className={`${fieldClass} min-h-24 resize-none`} />
      </label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-slate-700">Date &amp; time <span className="text-red-500">*</span>
          <input required type="datetime-local" value={task.dueDate || ""} onChange={(e) => setTask((prev) => ({ ...prev, dueDate: e.target.value }))} className={fieldClass} />
        </label>
        <label className="block text-sm font-bold text-slate-700">Priority
          <select value={task.priority || "Medium"} onChange={(e) => setTask((prev) => ({ ...prev, priority: e.target.value }))} className={fieldClass}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm font-bold text-slate-700">Status
        <select value={task.status} onChange={(e) => setTask((prev) => ({ ...prev, status: e.target.value }))} className={fieldClass}>
          <option>Todo</option><option>In Progress</option><option>Done</option>
        </select>
      </label>
      <div className="mt-6 flex gap-3"><button type="button" onClick={onCancel} className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600">Cancel</button>
        <button type="button" onClick={onSave} className="flex-1 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700">{saveLabel}</button></div>
    </div>
  </div>;
};

export default TasksPage;
