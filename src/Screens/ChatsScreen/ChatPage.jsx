import { Link, useParams } from "react-router-dom";
import "./ChatPage.css";
import ChatMessage from "../../Components/ChatMessage/ChatMessage";
import { useState } from "react";
import SidebarChats from "../../Components/SidebarChats/SidebarChats";

function ChatPage({ chats, setChats }) {
  const { id } = useParams();
  const chatEncontrado = chats.find((i) => i.id === Number(id));
  const [mensajeNuevo, setMensajeNuevo] = useState("");

  function enviarMensaje(evento) {
    evento.preventDefault();

    if (!mensajeNuevo.trim()) return;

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

  if (!chatEncontrado) {
    return (
      <div className="chatNoEncontrado">
        <p>Este chat no existe.</p>
        <Link to="/">Volver a los contactos</Link>
      </div>
    );
  }

  return (
    <div className="chatLayout">
      <SidebarChats chats={chats} />

      <main className="chatMain">
        <header className="chatHeader">
          <Link to="/" className="mobileBackLink">
            ←
          </Link>

          <img
            src={chatEncontrado.avatar}
            alt=""
            className="imagenAvatarChat"
          />

          <p className="chatNombre">{chatEncontrado.nombre}</p>
        </header>

        <div className="mensajesContainer">
          {chatEncontrado.mensajes.map((mens) => (
            <div key={mens.id_mensaje}>
              <ChatMessage mens={mens} />
            </div>
          ))}
        </div>

        <form onSubmit={enviarMensaje} className="formMensajeLayout">
          <input
            type="text"
            value={mensajeNuevo}
            onChange={(evento) => setMensajeNuevo(evento.target.value)}
            className="inputFormMensaje"
            required
            placeholder="Escribí tu mensaje..."
          />

          <button type="submit" className="formBotonEnviar">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9e9eac"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"></path>
              <path d="M20.7 3.3 9.34 14.66"></path>
            </svg>
          </button>
        </form>
      </main>
    </div>
  );
}

export default ChatPage;
