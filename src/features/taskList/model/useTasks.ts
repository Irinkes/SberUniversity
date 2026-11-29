import { useState } from 'react'
import type { Task } from 'entities/task/model/types';

export type Filter = 'all' | 'completed' | 'incomplete';

export type TaskListProps = {
    tasks: Task[]
    filter: Filter
    setFilter: (f: Filter) => void
};


const initialTasks: Task[] = [
  { id: '1', title: 'Сделать домашку', completed: false },
  { id: '2', title: 'Сьесть слойку', completed: true },
  { id: '3', title: 'Полить орхидею', completed: false },
];

export function useTasks(): {
    tasks: Task[];                   // отфильтрованные задачи
    filter: Filter;                  // текущий фильтр
    setFilter: (f: Filter) => void;  // смена фильтра
    removeTask: (id: string) => void; // удаление задачи по ID
} {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>('all');

const filteredTasks = tasks.filter((task: Task) => {
  if (filter === 'completed') return task.completed;
  if (filter === 'incomplete') return !task.completed;

  return true;
});

  const removeTask = (id: string): void => {
    setTasks((prevTasks: Task[]) => prevTasks.filter((task) => task.id !== id));
  };

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
  };
}