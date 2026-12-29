import { Routes, Route} from "react-router-dom"
import ChatPage from "./Screens/ChatsScreen/ChatPage";
import HomeScreen from "./Screens/HomeScreen/HomeScreen";
function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<HomeScreen/>}/>
        <Route path='/chat/:id' element={<ChatPage/>} />
      </Routes>
    </>
  );
}

export default App
