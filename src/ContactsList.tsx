import { API_URL } from "./constants/API_URL";
import type { Contact } from "./types/Contact";

interface Props {
  contacts: Contact[]
  onDelete: () => void
}

function ContactsList({ contacts, onDelete }: Props) {

  const handleDelete = async (id: number) => {
    const res = await fetch(API_URL + "/" + id, {
      method: "DELETE",
      headers: {
        'Content-Type': 'application/json'
      },
    });
    alert(res.ok ? "Contacto eliminado." : "Algo salió mal.")
    onDelete()
  }

  return (
    <div className="my-5 rounded-lg bg-stone-700 p-5">
      <table className="w-full">
        <thead>
          <tr className="border-b-2">
            <th className="py-1 text-start">Nombre</th>
            <th className="py-1 text-start">Teléfono</th>
            <th className="py-1 text-start">Correo</th>
            <th className="py-1 text-start">Foto</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {contacts.map(contact => (
            <tr key={contact.id} className="border-b-2 border-b-stone-600">
              <td className="py-4">{contact.nombre}</td>
              <td className="py-1">{contact.telefono}</td>
              <td className="py-1">{contact.correo}</td>
              <td className="py-1">{contact.foto}</td>
              <td>
                <div className="py-1 flex  justify-center items-center gap-2">
                  <button className="bg-blue-300 text-black p-4 text-sm font-semibold px-2 py-1 rounded-lg cursor-pointer">
                    Editar
                  </button>
                  <button
                    className="bg-red-500 text-white p-4 text-sm font-semibold px-2 py-1 rounded-lg cursor-pointer"
                    onClick={() => handleDelete(contact.id!)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContactsList;