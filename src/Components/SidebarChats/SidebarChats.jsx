import "./SidebarChats.css";
import { Link } from "react-router-dom";

function SidebarChats({ chats }) {
  return (
    <div className="text">
      {chats.map((chat) => (
        <div key={chat.id}>
          <Link to={"/chat/" + chat.id}>
            <span>{chat.nombre}</span>
            <p>{chat.mensajes[chat.mensajes.length - 1].mensaje}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default SidebarChats;
