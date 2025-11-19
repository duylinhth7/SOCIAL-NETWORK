import { io } from "socket.io-client";


const user_id = localStorage.getItem("user_id");

const socket = io("http://localhost:3000/", {
  transports: ["websocket"],
  query: {user_id},
   autoConnect: true,
});


socket.on("connect", () => {
  console.log("Socket connected:", socket.id);
});


export default socket;