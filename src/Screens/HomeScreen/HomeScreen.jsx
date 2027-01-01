import SidebarChats from "../../Components/SidebarChats/SidebarChats";
import { useState } from "react";
import "./HomeScreen.css"

function HomeScreen({ chats }) {
  return (
    <div className="layout">

        <SidebarChats chats={chats} />
        <main>
          <h1 className="text-h1">WhatsApp Web Clone</h1>
          <p className="text-p">
            Selecciona un chat de la izquierda o crea un contacto nuevo para
            comenzar a enviar mensajes.
          </p>
        </main>

    </div>
  );
}

export default HomeScreen;
