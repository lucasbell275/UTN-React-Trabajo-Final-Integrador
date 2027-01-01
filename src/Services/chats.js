import defaultAvatar from "../assets/default-avatar.webp";
const chats = [
  {
    id: 1,
    nombre: "Martina",
    en_linea: true,
    numero: 1150423293,
    avatar: defaultAvatar,
    mensajes: [
      {
        id_mensaje: 1,
        propioBoolean: false,
        mensaje: "Hola",
        timestamp: Date.now() - 10 * 60 * 1000,
      },
      {
        id_mensaje: 2,
        propioBoolean: false,
        mensaje: "¿Todo bien?",
        timestamp: Date.now() - 10 * 60 * 1000,
      },
      {
        id_mensaje: 3,
        propioBoolean: true,
        mensaje: "Hola, aca ando, ¿vos?",
        timestamp: Date.now() - 10 * 60 * 1000,
      },
      {
        id_mensaje: 4,
        propioBoolean: true,
        mensaje:
          "Acordate de descolgar la ropa antes de que se largue a llover",
        timestamp: Date.now() - 10 * 60 * 1000,
      },
    ],
  },
  {
    id: 2,
    nombre: "Matias",
    en_linea: false,
    numero: 1151432532,
    avatar: defaultAvatar,
    mensajes: [
      {
        id_mensaje: 1,
        propioBoolean: false,
        mensaje: "Hola",
        timestamp: Date.now() - 10 * 60 * 1000,
      },
      {
        id_mensaje: 2,
        propioBoolean: true,
        mensaje: "Hola Matias, ¿todo tranqui?",
        timestamp: Date.now() - 10 * 60 * 1000,
      },
      {
        id_mensaje: 3,
        propioBoolean: false,
        mensaje: "Todo excelente, ¿Y vos?",
        timestamp: Date.now() - 10 * 60 * 1000,
      },
    ],
  },
];

export default chats;
