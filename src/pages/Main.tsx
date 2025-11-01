"use client";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/src/store/store";
import {
  addContact,
  editContact,
  deleteContact,
} from "@/src/features/contactSlice";
import { Alert } from "react-bootstrap";
import { useForm, SubmitHandler } from "react-hook-form";
import Filters from "../widgets/Filters/Filters";
import ContactsData from "../widgets/ContactsData/ContactsData";
import ModalContact from "../widgets/Modal";

export type FormValues = {
  type: "Email" | "Phone" | "Address";
  value: string;
  description: string;
};

export default function App() {
  const contacts = useSelector(
    (state: RootState) => state.contacts.contactList
  );
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentContact, setCurrentContact] = useState<string | null>(null);
  const [alert, setAlert] = useState<string | null>(null);
  const [filter, setFilter] = useState<"new" | "old">("new");
  const [filterType, setFilterType] = useState<
    "All" | "Email" | "Phone" | "Address"
  >("All");

  const { register, handleSubmit, reset, setValue } = useForm<FormValues>();

  const handleAdd = () => {
    setEditMode(false);
    reset();
    setShowModal(true);
  };

  const handleEdit = (id: string) => {
    const contact = contacts.find((c) => c.id === id);
    if (contact) {
      setValue("type", contact.type);
      setValue("value", contact.value);
      setValue("description", contact.description);
      setCurrentContact(id);
      setEditMode(true);
      setShowModal(true);
    }
  };

  const handleDelete = (id: string) => {
    dispatch(deleteContact(id));
  };

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    if (editMode && currentContact) {
      dispatch(editContact({ id: currentContact, ...data }));
    } else {
      dispatch(addContact(data));
    }
    setAlert(editMode ? "Контакт обновлен!" : "Контакт добавлен!");
    setTimeout(() => {
      setAlert(null);
      setShowModal(false);
    }, 2000);
  };

  const filteredContacts = contacts
    .filter((c) => (filterType === "All" ? true : c.type === filterType))
    .sort((a, b) =>
      filter === "new" ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id)
    );

  return (
    <div className="container">
      <h1>Контактная книжка</h1>
      <Filters
        handleAdd={handleAdd}
        setFilter={setFilter}
        setFilterType={setFilterType}
      />
      {alert && <Alert variant="success" className="mt-3">{alert}</Alert>}
      <ContactsData
        filteredContacts={filteredContacts}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
      <ModalContact
        showModal={showModal}
        setShowModal={setShowModal}
        editMode={editMode}
        register={register}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
      />
    </div>
  );
}
