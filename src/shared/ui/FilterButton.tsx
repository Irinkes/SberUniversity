import styles from './FilterButton.module.css';

interface Props {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function FilterButton({ label, active, onClick }: Props) {
  return (
    <button
      className={`${styles.button} ${active ? styles.active : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}