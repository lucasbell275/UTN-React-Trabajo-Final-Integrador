import { Routes, Route } from "react-router-dom";
import ChatPage from "./Screens/ChatsScreen/ChatPage";
import HomeScreen from "./Screens/HomeScreen/HomeScreen";
import { useState } from "react";
import chatsIniciales from "./Services/chats";
import NewContact from "./Components/NewContact/NewContact"
import NotFoundScreen from "./Screens/NotFoundScreen/NotFoundScreen";

function App() {
  const [chats, setChats] = useState(chatsIniciales);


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
        <Route
          path="/chat/nuevo"
          element={<NewContact chats={chats} setChats={setChats} />}
        />
        <Route path="/*" element={<NotFoundScreen/>}/> 
      </Routes>
    </>
  );
}

export default App;
