import { memo } from "react";
import type { Task } from "../model/types";
import { DeleteButton } from "shared/ui/DeleteButton";
import styles from "./TaskCard.module.css";

type Props = {
  task: Task;
  removeTask: (id: string) => void;
};

export const TaskCard = memo(function TaskCard({ task, removeTask }: Props) {
  return (
    <div className={`${styles.card} ${task.completed ? styles.completed : ""}`}>
      <h3>{task.title}</h3>
      <div>
        <span>{task.completed ? "Выполнено" : "В процессе"}</span>
        <DeleteButton onClick={() => removeTask(task.id)} />
      </div>
    </div>
  );
});
