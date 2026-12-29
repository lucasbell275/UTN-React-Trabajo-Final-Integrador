import { useParams } from "react-router-dom"
import chats from "../../Services/chats"
import "./ChatPage.css"
import ChatMessage from "../../Components/ChatMessage/ChatMessage";
import { useEffect, useState } from "react";

function ChatPage() {

  const { id } = useParams();
  const chatEncontrado = chats.find((i) => i.id === Number(id));
  const [mensajeHistorial, setMensajeHistorial] = useState(chatEncontrado.mensajes);
  const [mensajeNuevo, setMensajeNuevo] = useState("");

  function enviarMensaje(evento){
    evento.preventDefault()

    const cloned_messages = [...mensajeHistorial]
    const mensaje_nuevo = {
      id: mensajeHistorial.length + 1,
      mensaje: mensajeNuevo,
      propioBoolean: true,
    }
    cloned_messages.push(mensaje_nuevo)
    setMensajeHistorial(cloned_messages)
    setMensajeNuevo("")
  }

  return (
    <div>
      <header className="chatHeader">
        {" "}
        Nombre del chat: {chatEncontrado.nombre}
      </header>
      {mensajeHistorial.map((mens) => (
        <div key={mens.id}>
          <ChatMessage mens={mens}/>
        </div>
      ))}
      <form onSubmit={enviarMensaje}>
        <input type="text" value={mensajeNuevo} onChange={(evento) => setMensajeNuevo(evento.target.value)} />
        <button type="submit">Mandar mensaje</button>
      </form>
    </div>
  );
}

export default ChatPage