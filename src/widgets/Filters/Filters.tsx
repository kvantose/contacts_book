import { Button, Form } from "react-bootstrap";
import styles from "./Filters.module.css";
interface FiltersProps {
  handleAdd: () => void;
  setFilter: (value: "new" | "old") => void;
  setFilterType: (value: "All" | "Email" | "Phone" | "Address") => void;
}

export default function Filters({
  handleAdd,
  setFilter,
  setFilterType,
}: FiltersProps) {
  return (
    <div className={styles.container}>
      <Button onClick={handleAdd}>Добавить</Button>
      <Form.Select
        className={styles.select}
        onChange={(e) =>
          setFilterType(e.target.value as "All" | "Email" | "Phone" | "Address")
        }
      >
        <option value="All">Все</option>
        <option value="Email">Email</option>
        <option value="Phone">Телефон</option>
        <option value="Address">Адрес</option>
      </Form.Select>
      <Form.Select
        className={styles.select}
        onChange={(e) => setFilter(e.target.value as "new" | "old")}
      >
        <option value="new">Сначала новые</option>
        <option value="old">Сначала старые</option>
      </Form.Select>
    </div>
  );
}
