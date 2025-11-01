import { Button } from "react-bootstrap";
import styles from "./ContactsData.module.css"
interface IContact {
  id: string;
  type: string;
  value: string;
  description: string;
}

interface IContactData {
  filteredContacts: IContact[];
  handleEdit: (id: string) => void;
  handleDelete: (id: string) => void;
}

export default function ContactsData({
  filteredContacts,
  handleEdit,
  handleDelete,
}: IContactData) {
  return (
    <div className={styles.container}>
      {filteredContacts.map((contact) => (
        <div key={contact.id} className={styles.card}>
          <strong>{contact.type}:</strong> {contact.value} (
          {contact.description})
          <Button
            variant="warning"
            size="sm"
            onClick={() => handleEdit(contact.id)}
          >
            Редактировать
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDelete(contact.id)}
          >
            Удалить
          </Button>
        </div>
      ))}
    </div>
  );
}
