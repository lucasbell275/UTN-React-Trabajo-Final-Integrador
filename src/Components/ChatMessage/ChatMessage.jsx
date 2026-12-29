
import "./ChatMessage.css"
function ChatMessage({mens}) {
        console.log(mens.mensaje);
  return (
    <div key={mens.id}>
        <p className={mens.propioBoolean ? "propioTrue" : "propioFalse"}> {mens.mensaje} </p>



    </div>
  );
}

export default ChatMessage;
