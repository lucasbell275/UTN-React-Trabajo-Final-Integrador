import { useEffect, useState } from "react";
import  "./NewContact.css"
import {Link, useNavigate} from "react-router-dom"
import defaultAvatar from "../../assets/default-avatar.webp"


export default function NewContact({ chats, setChats }) {
    const [nombreChatNuevo, setNombreChatNuevo] = useState("");
    const [numeroChatNuevo, setNumeroChatNuevo] = useState("");
    const [idChatNuevo, setIdChatNuevo] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
      if(idChatNuevo !== null){
        navigate(`/chat/${idChatNuevo}`);
      }
    }, [idChatNuevo])
    function enviarChat(evento) {
      evento.preventDefault();

      if (nombreChatNuevo === "" || numeroChatNuevo === "") {
        return;
      }
      const nuevoChat = {
        id: chats.length + 1,
        nombre: nombreChatNuevo,
        numero: numeroChatNuevo,
        mensajes: [],
        en_linea: false,
        avatar: defaultAvatar,
      };
      const chats_clon = [...chats];
      chats_clon.push(nuevoChat);
      setChats(chats_clon);
      setNombreChatNuevo("");
      setNumeroChatNuevo("");

      setIdChatNuevo(nuevoChat.id)

    }
  return (
    <div className="newContactLayout">
      <div className="newContactCard">
        <header className="newContactHeader">
          <Link to="/" className="svgHeader">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9147FF"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-left"
              aria-hidden="true"
            >
              <path d="m12 19-7-7 7-7"></path>
              <path d="M19 12H5"></path>
            </svg>
          </Link>
          <h3>Nuevo contacto</h3>
        </header>

          <form onSubmit={enviarChat} className="newContactForm">
            <div className="grupoForm">
              <label for="nombre">Nombre completo</label>
              <input
                type="text"
                onChange={(evento) => setNombreChatNuevo(evento.target.value)}
                value={nombreChatNuevo}
                name="nombre"
                className="formInput"
                id="nombre"
                placeholder="Nombre..."
              />
            </div>
            <div className="grupoForm">
              <label for="numero">Numero de telefono</label>
              <input
                type="number"
                onChange={(evento) => setNumeroChatNuevo(evento.target.value)}
                value={numeroChatNuevo}
                name="numero"
                id="numero"
                className="formInput"
                placeholder="Numero...."
              />
            </div>

            <button type="submit" className="botonEnviar">
              Agregar contacto
            </button>
          </form>
        
      </div>
    </div>
  );
}
