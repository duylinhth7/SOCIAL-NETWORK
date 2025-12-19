import { io } from "socket.io-client";
const url_be = `${process.env.REACT_APP_BACKEND_URL}`;

const user_id = localStorage.getItem("user_id");

const socket = io(url_be, {
  transports: ["websocket"],
  query: {user_id},
   autoConnect: true,
});


socket.on("connect", () => {
  console.log("Socket connected:", socket.id);
});


export default socket;