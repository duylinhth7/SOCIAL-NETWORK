import { useEffect, useState, useRef } from "react";
import { getMessagesApi } from "../api/chat.api";
import EmojiPicker from "emoji-picker-react";
import socket from "../socket";
import { SmileOutlined, DeleteFilled } from "@ant-design/icons";
import { useParams } from "react-router-dom";
import { getListRoomChatApi } from "../api/roomChat.api";

function ChatBox({ user }) {
    const [messages, setMessages] = useState([]);
    const [valueMessage, setValueMessage] = useState("");
    const [typing, setTyping] = useState(null);
    const [openEmotion, setOpenEmotion] = useState(false);
    const messageEndRef = useRef(null);
    const [room, setRoom] = useState(null);
    const { roomId } = useParams();
    
    useEffect(() => {
        const getListRoomChat = async () => {
            const listRoomChat = await getListRoomChatApi();
            setRoom(listRoomChat.find((item) => item._id === roomId));
        };
        getListRoomChat()
    }, [roomId])
    useEffect(() => {
        const fetchMessages = async () => {
            if (room?._id) {
                const data = await getMessagesApi(room._id);
                setMessages(data);
                socket.emit("CLIENT_JOIN_ROOM", {
                    roomId: room._id,
                    user_id: user._id,
                });
            }
        };
        fetchMessages();
    }, [room]);

    //Socket nhận tin nhắn mới
    useEffect(() => {
        const handleNewMessage = (msg) => {
            if (msg.roomId === room._id) {
                setMessages((prev) => [...prev, msg]);
            }
        };
        socket.on("SERVER_RETURN_MESSAGE", handleNewMessage);
        return () => socket.off("SERVER_RETURN_MESSAGE", handleNewMessage);
    }, [room]);

    //Cuộn xuống dưới
    useEffect(() => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, typing]);

    // Khi user nhập tin nhắn
    const handleChangeInput = (value) => {
        setValueMessage(value);
        socket.emit("CLIENT_ON_KEY", {
            user: user,
            idRoomChat: roomId
        })
    };
    useEffect(() => {
        const handleTyping = (data) => {
            console.log(roomId);

            setTyping(data)

            setTimeout(() => {
                setTyping(null)
            }, 2000)
        }
        socket.on("SERVER_RETURN_ON_KEY", handleTyping);
        return () => socket.off("SERVER_RETURN_ON_KEY", handleTyping)
    }, [])

    //Gửi tin nhắn mới
    const handleSubmit = (e) => {
        e.preventDefault();
        socket.emit("CLIENT_SEND_MESSAGE", {
            message: valueMessage,
            user_id: {
                _id: user._id,
                avatar: user.avatar,
                fullname: user.fullname
            },
            roomId: room._id,
        });
        setValueMessage("");
    };

    //Xóa tin nhắn;
    const handleDeleteMessage = async (data) => {
        socket.emit("CLIENT_DELETE_MESAGE", data);
    };
    useEffect(() => {
        socket.on("SERVER_RETURN_DELETE_MESSAGE", (data) => {
            if (data) {
                setMessages((prev) => prev.map(
                    msg => msg._id === data._id ? { ...msg, message: "Tin nhắn đã bị xóa..." } : msg
                ))
            }
        });
        return () => {
            socket.off("SERVER_RETURN_DELETE_MESSAGE")
        }
    }, [])

    //Loading tin nhắn
    if (!room) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
            </div>
        );
    }

    return (

        <div className="flex flex-col h-screen">
            {/* Header */}
            <div className="pl-5 border-b border-gray-300 p-5 flex-shrink-0">
                {room.typeRoom === "private"
                    ? room.users
                        .filter((u) => u.user_id._id !== user._id)
                        .map((u) => (
                            <div className="flex items-center gap-3" key={u.user_id._id}>
                                <img
                                    className="w-12 h-12 object-cover rounded-full"
                                    src={u.user_id.avatar}
                                    alt=""
                                />
                                <div className="font-semibold">{u.user_id.fullname}</div>
                            </div>
                        ))
                    : (
                        <div className="flex items-center gap-3">
                            <img
                                className="w-12 h-12 object-cover rounded-full"
                                src={room.avatar || "http://handsontek.net/images/Teams/Group%20Chat%20Images/hero.png"}
                                alt=""
                            />
                            <div className="font-semibold">{room.title || "Nhóm chưa có tên"}</div>
                        </div>
                    )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-3">
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`flex items-center group gap-3 ${msg.user_id._id === user._id ? "flex-row-reverse" : "flex-row"
                            }`}
                    >
                        <img className="w-8 h-8 rounded-full object-cover" title={msg.user_id.fullname} src={msg.user_id.avatar} />
                        <span
                            className={`${msg.user_id === user._id ? "bg-blue-500" : "bg-red-500"
                                } py-1 px-3 rounded-3xl text-white max-w-[60%] break-words`}
                        >
                            {msg.message}
                        </span>

                        <div className="flex flex-row-reverse items-center gap-3 opacity-0 group-hover:opacity-100">
                            <span className="text-xs">{msg.createdAt ? new Date(msg.createdAt).toLocaleString() : "vừa xong"}</span>
                            {
                                msg.user_id._id === user._id ? (<><span className="cursor-pointer hover:text-red-600" title="Xóa tin nhắn" onClick={() => { handleDeleteMessage(msg) }}><DeleteFilled /> </span></>) : (<></>)
                            }
                        </div>
                    </div>
                ))}
                {typing && typing.user._id !== user._id && typing.idRoomChat === roomId && (
                    <div className="flex justify-start">
                        <img className="w-8 h-8 rounded-full object-cover" title={typing.user.fullname} src={typing.user.avatar} />
                        <span className=" ml-3 bg-gray-200 text-gray-700 py-1 px-3 rounded-2xl max-w-[40%] italic text-sm font-medium shadow-sm">
                            {typing.fullname ? `${typing.fullname} đang nhập...` : "Đang nhập tin nhắn..."}
                        </span>
                    </div>
                )}

                <div ref={messageEndRef} />
            </div>

            {/* Input */}
            <form
                className="border-t border-gray-300 p-4 flex items-center gap-3"
                onSubmit={handleSubmit}
            >
                <span className="text-2xl" onClick={() => setOpenEmotion(!openEmotion)}>
                    <SmileOutlined />
                </span>
                <input
                    value={valueMessage}
                    onChange={(e) => handleChangeInput(e.target.value)}
                    placeholder="Nhập tin nhắn..."
                    className="flex-1 border border-gray-300 rounded-full px-4 py-2 outline-none"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-2 rounded-full"
                >
                    Gửi
                </button>
            </form>

            <div className="absolute bottom-[70px]">
                <EmojiPicker onEmojiClick={(e) => setValueMessage((prev) => prev + e.emoji)} open={openEmotion} />
            </div>
        </div>
    );
}

export default ChatBox;
