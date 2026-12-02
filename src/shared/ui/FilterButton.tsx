import styles from "./FilterButton.module.css";

type Option<T extends string> = {
  value: T;
  label: string;
};

interface Props<T extends string> {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
}

export function FilterButton<T extends string>({
  label,
  value,
  options,
  onChange,
}: Props<T>) {
  return (
    <label className={styles.wrapper}>
      <span className={styles.label}>{label}</span>

      <select
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
