import { Routes, Route } from "react-router-dom";
import ChatPage from "./Screens/ChatsScreen/ChatPage";
import HomeScreen from "./Screens/HomeScreen/HomeScreen";
import { useState } from "react";
import chatsIniciales from "./Services/chats";

function App() {
  const [chats, setChats] = useState(chatsIniciales);
  console.log(chats);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<HomeScreen chats={chats} setChats={setChats} />}
        />
        <Route
          path="/chat/:id"
          element={<ChatPage chats={chats} setChats={setChats} />}
        />
      </Routes>
    </>
  );
}

export default App;
