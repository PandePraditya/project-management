"use client";

import { useSearchQuery } from "@/state/api";
import React, { useMemo, useState } from "react";
import { debounce } from "lodash";
import Header from "@/components/Header";
import TaskCard from "@/components/TaskCard";
import ProjectCard from "@/components/ProjectCard";
import UserCard from "@/components/UserCard";

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const {
    data: searchResults,
    isLoading,
    isError,
  } = useSearchQuery(searchTerm, {
    skip: searchTerm.length < 3, // Only active after 3 characters
  });

  // 500ms so each types waits for a few seconds, basically no overtyping so backend has some room
  const handleSearch = useMemo(
    () =>
      debounce((event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
      }, 500),
    [],
  );

  return (
    <div className="p-8">
      <Header name="Search" />
      <div>
        <input
          type="text"
          placeholder="Search..."
          className="w-1/2 rounded border p-3 shadow"
          onChange={handleSearch}
        />
      </div>
      <div className="p-5">
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error occurred while fetching search results.</p>}
        {!isLoading && !isError && searchResults && (
            <div className="space-y-4">
                {/* Tasks */}
                {searchResults.tasks && searchResults.tasks?.length > 0 && (
                    <h2>Tasks</h2>
                )}
                {searchResults.tasks?.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}

                {/* Projects */}
                {searchResults.projects && searchResults.projects?.length > 0 && (
                    <h2>Projects</h2>
                )}
                {searchResults.projects?.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}

                {/* Users */}
                {searchResults.users && searchResults.users?.length > 0 && (
                    <h2>Users</h2>
                )}
                {searchResults.users?.map((user) => (
                    <UserCard key={user.userId} user={user} />
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default Search;
