import styles from "./TaskList.module.css";
import { TaskCard } from "entities/task";
import { FilterButton } from "shared/index";
import type { TaskListProps } from "../model/useTasks";

export function TasksList({
  tasks,
  filter,
  setFilter,
  removeTask,
}: TaskListProps) {
  return (
    <div className={styles.tasks}>
      <div className={styles.filters}>
        <FilterButton
          label="Статус:"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "Все задачи" },
            { value: "completed", label: "Выполненные" },
            { value: "incomplete", label: "Невыполненные" },
          ]}
        />
      </div>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} removeTask={removeTask} />
      ))}
    </div>
  );
}
