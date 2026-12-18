import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";
import type { Task } from "entities/task/model/types";

export type Filter = "all" | "completed" | "incomplete";

export type UseTasksReturn = {
  tasks: Task[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  removeTask: (id: string) => void;
  isLoading: boolean;
  error: FetchBaseQueryError | SerializedError | undefined;
};

export type TaskListProps = {
  tasks: Task[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  removeTask: (id: string) => void;
};
