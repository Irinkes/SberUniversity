import { TasksList, useTasks } from "features/taskList";

export function TaskWidget() {
  const { tasks, filter, setFilter, removeTask, isLoading } = useTasks();

  if (isLoading) return <p>Tasks are loading...</p>;

  return (
    <div>
      <h2>Декабрь</h2>
      <p>Список задач на декабрь 2026</p>

      {isLoading ? (
        <p>Tasks are loading...</p>
      ) : (
        <TasksList
          tasks={tasks}
          filter={filter}
          setFilter={setFilter}
          removeTask={removeTask}
        />
      )}
    </div>
  );
}
