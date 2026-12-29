import SidebarChats from "../../Components/SidebarChats/SidebarChats"
import chats from "../../Services/chats";
function HomeScreen() {
  return (
    <div>
      <SidebarChats chats={chats}/>
    </div>
  );
}

export default HomeScreen