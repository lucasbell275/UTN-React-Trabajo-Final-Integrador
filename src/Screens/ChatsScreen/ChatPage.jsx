import { Link, useParams } from "react-router-dom";
import "./ChatPage.css";
import ChatMessage from "../../Components/ChatMessage/ChatMessage";
import { useEffect, useState } from "react";


function ChatPage({ chats, setChats }) {
  const { id } = useParams();
  const chatEncontrado = chats.find((i) => i.id === Number(id));
  console.log("Chat recibido:", chats);
  console.log("Chat encontrado:", chatEncontrado);
  const [mensajeNuevo, setMensajeNuevo] = useState("");

  function enviarMensaje(evento) {
    evento.preventDefault();

    const cloned_messages = [...chatEncontrado.mensajes];
    const mensaje_nuevo = {
      id: chatEncontrado.mensajes.length + 1,
      mensaje: mensajeNuevo,
      propioBoolean: true,
    };
    cloned_messages.push(mensaje_nuevo);
    const arrayMensajesNuevo = chats.map((chat) =>
      chat.id === chatEncontrado.id
        ? {
            ...chat,
            mensajes: [...chat.mensajes, mensaje_nuevo],
          }
        : chat,
    );
    setChats(arrayMensajesNuevo);
    setMensajeNuevo("");
  }

  return (
    <div>
      <header className="chatHeader">
        <Link to="/">Volver</Link>
        Nombre del chat: {chatEncontrado.nombre}
      </header>
      {chatEncontrado.mensajes.map((mens) => (
        <div key={mens.id}>
          <ChatMessage mens={mens} />
        </div>
      ))}
      <form onSubmit={enviarMensaje}>
        <input
          type="text"
          value={mensajeNuevo}
          onChange={(evento) => setMensajeNuevo(evento.target.value)}
        />
        <button type="submit">Mandar mensaje</button>
      </form>
    </div>
  );
}

export default ChatPage;
