import { useState } from "react";
import type { Contact } from "./types/Contact";
import { API_URL } from "./constants/API_URL";

function Form() {
  const [showForm, setShowForm] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const object = Object.fromEntries(formData.entries());
    const fileName = (object.foto as any).name;
    
    const newContact = {
      ...object,
      foto: fileName,
    } as unknown as Contact;

    const myFetch = async () => {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newContact)
      });

      alert(res.ok ? "Contacto guardado." : "Algo salió mal.");
      (e.target as any).reset();
    }
    myFetch();
  }

  return (
    <>
      <div className="mt-10">
        <button
          className="bg-stone-200 text-black p-4 text-xl font-semibold px-5 py-2 rounded-lg cursor-pointer"
          onClick={() => setShowForm(prev => !prev)}
        >
          Nuevo contacto
        </button>
      </div>

      <div className={`${showForm ? "" : "hidden"} mt-10 max-w-xl w-full bg-stone-200 rounded-lg px-10 py-7 text-black`}>
        <form onSubmit={handleSubmit}>

          <div className="flex flex-col items-start gap-y-2 mb-4">
            <label htmlFor="" className="font-semibold">
              Nombre
            </label>
            <input
              type="text"
              name="nombre"
              required
              className="bg-white px-3 py-1 outline-none rounded-lg w-full" />
          </div>

          <div className="flex flex-col items-start gap-y-2 mb-4">
            <label htmlFor="" className="font-semibold">
              Teléfono
            </label>
            <input
              type="tel"
              name="telefono"
              maxLength={9}
              className="bg-white px-3 py-1 outline-none rounded-lg w-full" />
          </div>

          <div className="flex flex-col items-start gap-y-2 mb-4">
            <label htmlFor="" className="font-semibold">
              Correo
            </label>
            <input
              type="email"
              name="correo"
              required
              className="bg-white px-3 py-1 outline-none rounded-lg w-full" />
          </div>

          <div className="flex flex-col items-start gap-y-2 mb-4">
            <label htmlFor="" className="font-semibold">
              Foto
            </label>
            <input
              type="file"
              name="foto"
              className="bg-white px-3 py-1 outline-none rounded-lg w-full" />
          </div>

          <button
            type="submit"
            className="bg-blue-600 rounded-lg text-white px-5 py-2 text-lg cursor-pointer"
          >
            Guardar
          </button>
        </form>
      </div>
    </>
  );
}

export default Form;