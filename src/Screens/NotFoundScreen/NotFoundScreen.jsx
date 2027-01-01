import { Link } from "react-router-dom"
import "./NotFoundScreen.css"
function NotFoundScreen() {
  return (
    <div class="notFoundLayout">
      <Link to="/" className="volverHome">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36px"
          height="36px"
          viewBox="0 0 24 24"
          fill="#723BC6"
        >
          <path d="M21 20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.49a1 1 0 0 1 .386-.79l8-6.223a1 1 0 0 1 1.228 0l8 6.223a1 1 0 0 1 .386.79zm-2-1V9.978l-7-5.444l-7 5.444V19z" />
        </svg>
        <p>Volver al home</p>
      </Link>
      <h4>
        Este chat/ruta no ha sido encontrada. Te recomiendo usar el Sidebar
        para evitar errores de navegacion
      </h4>
    </div>
  );
}

export default NotFoundScreen