import type { Task } from "../model/types";
import styles from "./TaskCard.module.css";

type Props = {
  task: Task,
};
  
export function TaskCard({ task }: Props) {
    return (
      <div className={`${styles.card} ${task.completed ? styles.completed : ''}`}>
        <h3>{task.title}</h3>
      <span>{task.completed ? 'Выполнено' : 'В процессе'}</span>
    </div>
    );
}