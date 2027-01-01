import "./ChatMessage.css";
function ChatMessage({ mens }) {
  console.log(mens.timestamp)
  return (
    <div
      className={mens.propioBoolean ? "propioTrue" : "propioFalse"}
       key={mens.id}
    >
      <p>{mens.mensaje}</p>
      <span className="mensajeHora">
        {new Date(mens.timestamp).toLocaleTimeString("es-AR", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  );
}

export default ChatMessage;
