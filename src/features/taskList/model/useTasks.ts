import { useState, useMemo, useCallback } from "react";
import type { Task } from "entities/task/model/types";

export type Filter = "all" | "completed" | "incomplete";

export type TaskListProps = {
  tasks: Task[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  removeTask: (id: string) => void;
};

const initialTasks: Task[] = [
  { id: "1", title: "Сделать домашку", completed: false },
  { id: "2", title: "Съесть слойку", completed: true },
  { id: "3", title: "Полить орхидею", completed: false },
  { id: "4", title: "Купить продукты", completed: false },
  { id: "5", title: "Разобрать рабочую почту", completed: true },
  { id: "6", title: "Приготовить ужин", completed: false },
  { id: "7", title: "Погулять в парке", completed: true },
  { id: "8", title: "Прочитать 20 страниц книги", completed: false },
  { id: "9", title: "Сделать зарядку", completed: true },
  { id: "10", title: "Проверить почту", completed: false },
  { id: "11", title: "Разобрать шкаф", completed: false },
  { id: "12", title: "Посмотреть урок по React", completed: true },
  { id: "13", title: "Купить корм для кота", completed: false },
  { id: "14", title: "Приготовить яблочные пирожки", completed: true },
  { id: "15", title: "Посмотреть любимый сериал", completed: false },
];

export function useTasks(): {
  tasks: Task[]; // отфильтрованные задачи
  filter: Filter; // текущий фильтр
  setFilter: (f: Filter) => void; // смена фильтра
  removeTask: (id: string) => void; // удаление задачи по ID
} {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>("all");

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
    filter,
    setFilter,
    removeTask,
  };
}
