const chats = [
  {
    id: 1,
    nombre: "Martina",
    en_linea: true,
    numero: 1150423293,

    mensajes: [
      { id_mensaje: 1, propioBoolean: false, mensaje: "Hola" },
      { id_mensaje: 2, propioBoolean: false, mensaje: "¿Todo bien?" },
      { id_mensaje: 3, propioBoolean: true, mensaje: "Hola, aca ando, ¿vos?" },
      {
        id_mensaje: 4,
        propioBoolean: true,
        mensaje:
          "Acordate de descolgar la ropa antes de que se largue a llover",
      },
    ],
  },
  {
    id: 2,
    nombre: "Matias",
    en_linea: false,
    numero: 1151432532,
    mensajes: [
      { id_mensaje: 1, propioBoolean: false, mensaje: "Hola" },
      {
        id_mensaje: 2,
        propioBoolean: true,
        mensaje: "Hola Matias, ¿todo tranqui?",
      },
      {
        id_mensaje: 3,
        propioBoolean: false,
        mensaje: "Todo excelente, ¿Y vos?",
      },
    ],
  },
];

export default chats;
