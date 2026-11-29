import styles from "./TaskList.module.css";
import type { Task } from 'entities/task';
import { TaskCard } from 'entities/task';
import { FilterButton } from 'shared/index'
import type { TaskListProps } from '../model/useTasks'


export function TasksList({ tasks, filter, setFilter }: TaskListProps) {
    return (
      <div className={styles.tasks}>
         <div className={styles.filters}>
        <FilterButton
          label="All"
          active={filter === 'all'}
          onClick={() => setFilter('all')}
        />

        <FilterButton
          label="Completed"
          active={filter === 'completed'}
          onClick={() => setFilter('completed')}
        />

        <FilterButton
          label="Incomplete"
          active={filter === 'incomplete'}
          onClick={() => setFilter('incomplete')}
        />
      </div>
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    );
}