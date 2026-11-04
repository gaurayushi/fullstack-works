import React, { useRef } from "react";
import {
  FiCalendar,
  FiArrowLeft,
  FiArrowRight,
  FiEdit3,
  FiMoreHorizontal,
  FiTrash2,
} from "react-icons/fi";

const STATUS_ORDER = ["Todo", "In Progress", "Done"];

const statusClassMap = {
  Todo: "bg-slate-100 text-slate-600",
  "In Progress": "bg-amber-100 text-amber-700",
  Done: "bg-emerald-100 text-emerald-700",
};

const priorityClassMap = {
  Low: "bg-sky-50 text-sky-700",
  Medium: "bg-amber-50 text-amber-700",
  High: "bg-rose-50 text-rose-700",
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const currentIndex = STATUS_ORDER.indexOf(task.status);
  const touchStartX = useRef(null);

  const moveStatus = (direction) => {
    const newIndex = currentIndex + direction;

    if (newIndex >= 0 && newIndex < STATUS_ORDER.length) {
      onStatusChange(task, STATUS_ORDER[newIndex]);
    }
  };

  return (
    <article
      onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchStartX.current !== null && touchStartX.current - event.changedTouches[0].clientX > 80) onDelete(task._id);
        touchStartX.current = null;
      }}
      className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-sm font-black leading-6 text-slate-900">
            {task.title}
          </h3>

          {task.description ? (
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
              {task.description}
            </p>
          ) : (
            <p className="mt-2 text-sm italic text-slate-400">
              No description added.
            </p>
          )}
        </div>

        <FiMoreHorizontal className="mt-1 shrink-0 text-slate-300" />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ${
            statusClassMap[task.status] || "bg-slate-100 text-slate-600"
          }`}
        >
          {task.status}
        </span>
        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ${priorityClassMap[task.priority] || priorityClassMap.Medium}`}>
          {task.priority || "Medium"}
        </span>
      </div>

      <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <FiCalendar className="text-indigo-500" />
        {task.dueDate
          ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(task.dueDate))
          : "No due date"}
      </p>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2">
          {currentIndex > 0 && (
            <button
              type="button"
              onClick={() => moveStatus(-1)}
              className="grid h-8 w-8 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50"
              title="Move backward"
            >
              <FiArrowLeft />
            </button>
          )}

          {currentIndex < STATUS_ORDER.length - 1 && (
            <button
              type="button"
              onClick={() => moveStatus(1)}
              className="grid h-8 w-8 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50"
              title="Move forward"
            >
              <FiArrowRight />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
            title="Edit task"
          >
            <FiEdit3 />
          </button>

          <button
            type="button"
            onClick={() => onDelete(task._id)}
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            title="Delete task"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
