import SidebarChats from "../../Components/SidebarChats/SidebarChats"

function HomeScreen({chats}) {
  return (
    <div>
      <SidebarChats chats={chats}/>
    </div>
  );
}

export default HomeScreen