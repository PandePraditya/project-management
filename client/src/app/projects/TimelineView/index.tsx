import { useAppSelector } from "@/app/redux";
import { useGetTasksQuery } from "@/state/api";
import { Gantt } from "@svar-ui/react-gantt";
import React, { useMemo, useState } from "react";

type Props = {
  id: string;
  setIsModalNewTaskOpen: (isOpen: boolean) => void;
};

type ScaleType = "day" | "week" | "month";

const Timeline = ({ id, setIsModalNewTaskOpen }: Props) => {
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const { data: tasks, error, isLoading } = useGetTasksQuery({
    projectId: Number(id),
  });

  const [scale, setScale] = useState<ScaleType>("month");

  const ganttTasks = useMemo(() => {
    return (
      tasks
        ?.filter((task) => task.startDate && task.dueDate)
        .map((task) => ({
          id: task.id,
          text: task.title,
          start: new Date(task.startDate as string),
          end: new Date(task.dueDate as string),
          progress: task.points ? (task.points / 10) * 100 : 0,
          type: "task",
          lazy: false,
        })) || []
    );
  }, [tasks]);

  const scalesConfig = useMemo(() => {
  if (scale === "day") {
    return [
      { unit: "month", step: 1, format: "%F %Y" },
      { unit: "day", step: 1, format: "%j" },
    ];
  }
  if (scale === "week") {
    return [
      { unit: "month", step: 1, format: "%F %Y" },
      { unit: "week", step: 1, format: "%W" },
    ];
  }
  // month
  return [
    { unit: "year", step: 1, format: "%Y" },
    { unit: "month", step: 1, format: "%F" },
  ];
}, [scale]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>An error occurred while fetching tasks</div>;

  return (
    <div className="px-4 xl:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2 py-5">
        <h1 className="me-2 text-lg font-bold dark:text-white">
          Project Tasks Timeline
        </h1>
        <div className="relative inline-block w-64">
          <select
            className="block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none focus:ring-4 dark:border-dark-secondary dark:bg-dark-secondary dark:text-white"
            value={scale}
            onChange={(e) => setScale(e.target.value as ScaleType)}
          >
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-md bg-white shadow dark:bg-dark-secondary dark:text-white">
        <div className={`timeline ${isDarkMode ? "dark" : ""}`}>
          <Gantt
            tasks={ganttTasks}
            scales={scalesConfig}
            columns={[
              { id: "text", header: "Task Name", width: 200 },
              { id: "start", header: "Start Date", width: 130, align: "center" },
              { id: "end", header: "End Date", width: 130, align: "center" },
            ]}
          />
        </div>
        <div className="px-4 py-4">
          <button
            className="flex items-center rounded bg-blue-500 px-3 py-2 text-white hover:bg-blue-600"
            onClick={() => setIsModalNewTaskOpen(true)}
          >
            Add New Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default Timeline;