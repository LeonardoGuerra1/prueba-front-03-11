import { useCallback, useEffect, useState } from "react";
import Form from "./Form";
import type { Contact } from "./types/Contact";
import { API_URL } from "./constants/API_URL";
import ContactsList from "./ContactsList";
import Searcher from "./Searcher";

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [shownContacts, setShownContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState<string>("");

  const loadContacts = useCallback((isFirst?: boolean, search?: string) => {
    const myFetch = async () => {
      const res = await fetch(API_URL + (search && search.length > 0 ? `?search=${search}` : ""));
      const data = await res.json();
      if (isFirst) {
        setContacts([...data.contactos]);
      }

      setShownContacts([...data.contactos])
      if (!isFirst && !search) {
        alert("Lista de contactos actualizada.");
      }
    };
    myFetch();
  }, []);

  useEffect(() => {
    loadContacts(true)
  }, []);

  useEffect(() => {
    if (search.length > 0) {
      loadContacts(false, search);
    } else {
      setShownContacts([...contacts]);
    }
  }, [search]);

  const handleReload = () => {
    setSearch(search);
  }

  return (
    <>
      <h1 className="text-5xl font-bold mt-10">
        Contactos
      </h1>

      <Form />
      <Searcher search={search} onSearch={setSearch} onReaload={handleReload} />
      <ContactsList contacts={shownContacts} onDelete={handleReload} />

    </>
  )
}

export default App
