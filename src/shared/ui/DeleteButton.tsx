import styles from "./DeleteButton.module.css";

type Props = {
  onClick: () => void;
};

export function DeleteButton({ onClick }: Props) {
  return (
    <div className={styles.button}>
      <button onClick={onClick}>Удалить</button>
    </div>
  );
}
