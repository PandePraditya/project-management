import { Task } from "@/state/api";
import { format } from "date-fns";
import Image from "next/image";
import React from "react";

type Props = {
  task: Task;
};

const StatusTag = ({ status }: { status: Task["status"] }) => (
  <span
    className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${
      status === "To Do"
        ? "bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300"
        : status === "Work In Progress"
          ? "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300"
          : status === "Under Review"
            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
            : status === "Completed"
              ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
              : ""
    }`}
  >
    {status}
  </span>
);

const priorityColor: Record<string, string> = {
  Urgent: "#ef4444",
  High:   "#fb923c",
  Medium: "#facc15",
  Low:    "#60a5fa",
};

const priorityDot: Record<string, string> = {
  Urgent: "text-red-200 bg-red-700",
  High:   "text-orange-200 bg-orange-700",
  Medium: "text-yellow-200 bg-yellow-700",
  Low:    "text-blue-200 bg-blue-700",
};

const Field = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex items-start gap-2">
    <span className="w-20 shrink-0 text-sm text-neutral-400 dark:text-neutral-500 pt-px">
      {label}
    </span>
    <span className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
      {value}
    </span>
  </div>
);

const TaskCard = ({ task }: Props) => {
  const bgPriority = task.priority ? priorityDot[task.priority] : "bg-neutral-400";
  const leftBorderColor = task.priority ? priorityColor[task.priority] : "#d4d4d4";

  return (
    <div
      className="rounded-lg bg-white dark:bg-dark-secondary dark:text-white shadow-sm border border-neutral-200 dark:border-neutral-700 border-l-4 flex flex-col gap-0 overflow-hidden"
      style={{ borderLeftColor: leftBorderColor }}
    >
      {/* Attachment */}
      {task.attachments && task.attachments.length > 0 && (
        <div className="w-full">
          <Image
            src={`/${task.attachments[0].fileURL}`}
            alt={task.attachments[0].fileName}
            width={400}
            height={160}
            className="w-full object-cover"
            style={{ maxHeight: 160 }}
          />
        </div>
      )}

      <div className="p-4 flex flex-col gap-3">
        {/* Header row: ID with Status */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-mono text-neutral-400 dark:text-neutral-500">
            #{task.id}
          </span>
          <StatusTag status={task.status} />
        </div>

        {/* Title */}
        <p className="text-base font-semibold text-neutral-800 dark:text-white leading-snug">
          {task.title}
        </p>

        {/* Description */}
        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed line-clamp-2">
          {task.description ?? "No description"}
        </p>

        <div className="border-t border-neutral-100 dark:border-neutral-700/50 pt-3 flex flex-col gap-1.5">
          {/* Priority */}
          <div className="flex items-center gap-2">
            <span className="w-20 shrink-0 text-sm text-neutral-400 dark:text-neutral-500">
              Priority
            </span>
            <span className={`flex items-center text-xs ${bgPriority} rounded-full px-3 py-1 font-semibold`}>
              {task.priority ?? "None"}
            </span>
          </div>

          {/* Tags */}
          <Field
            label="Tags"
            value={
              task.tags ? (
                <span className="flex flex-wrap gap-1">
                  {task.tags.split(",").map((tag) => (
                    <span
                      key={tag.trim()}
                      className="rounded bg-neutral-100 dark:bg-neutral-700 px-1.5 py-0.5 text-[11px] text-neutral-600 dark:text-neutral-300"
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </span>
              ) : (
                <span className="text-neutral-400">No tags</span>
              )
            }
          />
        </div>

        {/* Dates */}
        <div className="border-t border-neutral-100 dark:border-neutral-700/50 pt-3 flex flex-col gap-1.5">
          <Field
            label="Start"
            value={
              task.startDate
                ? format(new Date(task.startDate), "P")
                : <span className="text-neutral-400">Not set</span>
            }
          />
          <Field
            label="Due"
            value={
              task.dueDate
                ? format(new Date(task.dueDate), "P")
                : <span className="text-neutral-400">Not set</span>
            }
          />
        </div>

        {/* People */}
        <div className="border-t border-neutral-100 dark:border-neutral-700/50 pt-3 flex flex-col gap-1.5">
          <Field
            label="Author"
            value={task.author?.username ?? <span className="text-neutral-400">Unknown</span>}
          />
          <Field
            label="Assignee"
            value={task.assignee?.username ?? <span className="text-neutral-400">Not assigned</span>}
          />
        </div>
      </div>
    </div>
  );
};

export default TaskCard;