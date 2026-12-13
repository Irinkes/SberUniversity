import { useState, useMemo, useCallback, useEffect } from "react";

import { useGetTasksQuery } from "entities/task";
import type { Task } from "entities/task/model/types";
import type { UseTasksReturn, Filter } from "./types";

export function useTasks(): UseTasksReturn {
  const { data = [], isLoading, error } = useGetTasksQuery();
  const [tasks, setTasks] = useState<Task[]>(data);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (data && tasks.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTasks(data);
    }
  }, [data, tasks.length]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task: Task) => {
      if (filter === "completed") return task.completed;
      if (filter === "incomplete") return !task.completed;

      return true;
    });
  }, [tasks, filter]);

  const removeTask = useCallback((id: string): void => {
    setTasks((prevTasks: Task[]) => prevTasks.filter((task) => task.id !== id));
  }, []);

  return {
    tasks: filteredTasks,
    isLoading,
    error,
    filter,
    setFilter,
    removeTask,
  };
}
