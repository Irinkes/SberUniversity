import { TasksList, useTasks } from "features/taskList";

export function TaskWidget() {
  const { tasks, filter, setFilter, removeTask } = useTasks();

  return (
    <div>
      <h2>Декабрь</h2>
      <p>Список задач на декабрь 2026</p>

      <TasksList
        tasks={tasks}
        filter={filter}
        setFilter={setFilter}
        removeTask={removeTask}
      />
    </div>
  );
}
