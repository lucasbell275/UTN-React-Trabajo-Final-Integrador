import { Link, useParams } from "react-router-dom";
import "./ChatPage.css";
import ChatMessage from "../../Components/ChatMessage/ChatMessage";
import { useEffect, useState } from "react";
import SidebarChats from "../../Components/SidebarChats/SidebarChats";

function ChatPage({ chats, setChats }) {
  const { id } = useParams();
  const chatEncontrado = chats.find((i) => i.id === Number(id));
  const [mensajeNuevo, setMensajeNuevo] = useState("");

  function enviarMensaje(evento) {
    evento.preventDefault();

    const mensaje_nuevo = {
      id_mensaje: chatEncontrado.mensajes.length + 1,
      mensaje: mensajeNuevo,
      propioBoolean: true,
      timestamp: Date.now(),
    };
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
    <div className="layout">
      
        <SidebarChats chats={chats} />
      

      <main>
        <header className="chatHeader">

          <p> {chatEncontrado.nombre}</p>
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
      </main>
    </div>
  );
}

export default ChatPage;
