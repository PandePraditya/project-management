"use client";

import { useAppSelector } from "@/app/redux";
import Header from "@/components/Header";
import { useGetProjectsQuery } from "@/state/api";
import { Gantt } from "@svar-ui/react-gantt";
import React, { useMemo, useState } from "react";

type TaskTypeItems = "task" | "milestone" | "project";
type ScaleType = "day" | "week" | "month";

const Timeline = () => {
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const { data: projects, isLoading, isError } = useGetProjectsQuery();

  const [scale, setScale] = useState<ScaleType>("month");

  const ganttTasks = useMemo(() => {
    return (
      projects
        ?.filter((project) => project.startDate && project.endDate)
        .map((project) => ({
          id: project.id,
          text: project.name,
          start: new Date(project.startDate as string),
          end: new Date(project.endDate as string),
          progress: 50,
          type: "project" as TaskTypeItems,
          lazy: false,
        })) || []
    );
  }, [projects]);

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
    return [
      { unit: "year", step: 1, format: "%Y" },
      { unit: "month", step: 1, format: "%F" },
    ];
  }, [scale]);

  if (isLoading) return <div>Loading...</div>;
  if (isError || !projects)
    return <div>An error occurred while fetching projects</div>;

  return (
    <div className="max-w-full p-8">
      <header className="mb-4 flex items-center justify-between">
        <Header name="Projects Timeline" />
        <div className="relative inline-block w-64">
          <select
            className="focus:shadow-outline block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none dark:border-dark-secondary dark:bg-dark-secondary dark:text-white"
            value={scale}
            onChange={(e) => setScale(e.target.value as ScaleType)}
          >
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
          </select>
        </div>
      </header>

      <div className="overflow-hidden rounded-md bg-white shadow dark:bg-dark-secondary dark:text-white">
        <div className={`timeline ${isDarkMode ? "dark" : ""}`}>
          <Gantt
            tasks={ganttTasks}
            scales={scalesConfig}
            columns={[
              { id: "text", header: "Project Name", width: 130 },
              { id: "start", header: "From", width: 130, align: "center" },
              { id: "end", header: "To", width: 130, align: "center" },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default Timeline;