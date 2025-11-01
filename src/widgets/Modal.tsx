import { Button, Form, Modal } from "react-bootstrap";
import {
  UseFormRegister,
  UseFormHandleSubmit,
  SubmitHandler,
} from "react-hook-form";

export type FormValues = {
  type: "Email" | "Phone" | "Address";
  value: string;
  description: string;
};

interface IModalContact {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  editMode: boolean;
  register: UseFormRegister<FormValues>;
  handleSubmit: UseFormHandleSubmit<FormValues>;
  onSubmit: SubmitHandler<FormValues>;
}

export default function ModalContact({
  showModal,
  setShowModal,
  editMode,
  register,
  handleSubmit,
  onSubmit,
}: IModalContact) {
  return (
    <div>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editMode ? "Редактировать контакт" : "Добавить контакт"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3">
              <Form.Label>Тип</Form.Label>
              <Form.Select {...register("type", { required: true })}>
                <option value="Email">Email</option>
                <option value="Phone">Телефон</option>
                <option value="Address">Адрес</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Контакт</Form.Label>
              <Form.Control {...register("value", { required: true })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Описание</Form.Label>
              <Form.Control {...register("description")} />
            </Form.Group>
            <Button type="submit">Сохранить</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
