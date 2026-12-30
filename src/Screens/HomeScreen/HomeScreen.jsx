import SidebarChats from "../../Components/SidebarChats/SidebarChats";
import { useState } from "react";

function HomeScreen({ chats, setChats }) {
  const [nombreChatNuevo, setNombreChatNuevo] = useState("");
  const [numeroChatNuevo, setNumeroChatNuevo] = useState("");
  const [creandoNuevoChat, setCreandoNuevoChat] = useState(false)
  function enviarChat(evento){
    evento.preventDefault()
    setCreandoNuevoChat(true)
    if (nombreChatNuevo === "" || numeroChatNuevo === "") {
      return;
    };
    const nuevoChat = {
      id: chats.length + 1,
      nombre: nombreChatNuevo,
      numero: numeroChatNuevo,
      mensajes: [],
      en_linea: false
    }
    const chats_clon = [...chats]
    chats_clon.push(nuevoChat)
    setChats(chats_clon)
    setNombreChatNuevo("")
    setNumeroChatNuevo("")
  }
  return (
    <div>
      <form onSubmit={enviarChat}>
        <input type="text" onChange={(evento) => setNombreChatNuevo(evento.target.value)} value={nombreChatNuevo} name="nombre" />
        <input type="number" onChange={(evento) =>setNumeroChatNuevo(evento.target.value)} value={numeroChatNuevo} name="numero"/>
        <button type="submit">Agregar contacto</button>
      </form>
      <SidebarChats chats={chats} />
    </div>
  );
}

export default HomeScreen;
