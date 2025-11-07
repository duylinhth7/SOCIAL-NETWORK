import { useContext, useEffect, useState } from "react";
import { getListRoomChatApi } from "../api/roomChat.api";
import AuthContext from "../contexts/AuthContext";
import { DeleteFilled, FormOutlined, SmileOutlined } from "@ant-design/icons";
import { deleteMessageApi, getMessagesApi } from "../api/chat.api";
import EmojiPicker from "emoji-picker-react";
import socket from "../socket";

function Message() {
    const { user } = useContext(AuthContext)
    const [listRoomChat, setListRoomChat] = useState([]);
    const [idRoomChat, setIdRoomChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [openEmotion, setOpenEmotion] = useState(false);
    const [valueMessage, setValueMessage] = useState("");
    const [typing, setTyping] = useState(null);
    const fetchListRoomChat = async () => {
        const data = await getListRoomChatApi();
        if (data) setListRoomChat(data);
        // Join toàn bộ room luôn để nhận socket realtime
        data.forEach((room) => {
            socket.emit("CLIENT_JOIN_ROOM", {
                roomId: room._id,
                user_id: user._id,
            });
        });
    };

    //Xử lý chọn phong chat
    const currentRoom = listRoomChat.find(item => item._id === idRoomChat);
    const handleSelectRoom = async (id) => {
        setIdRoomChat(id);
    }

    //Xử lý chat
    const handleEmotion = (e) => {
        setValueMessage(prev => prev + e.emoji)
    }
    const fetchMessages = async () => {
        const data = await getMessagesApi(idRoomChat);
        setMessages(data);
    }

    const handleChangeInput = (value) => {
        setValueMessage(value);
        socket.emit("CLIENT_ON_KEY", {
            user_id: user._id,
            idRoomChat
        })
    }

    const handleSendMessage = () => {
        socket.emit("CLIENT_SEND_MESSAGE", {
            message: valueMessage,
            user_id: user._id,
            roomId: idRoomChat
        })
    }
    //Server Return
    useEffect(() => {
        const handleNewMessage = (msg) => {
            if (msg.roomId === idRoomChat) {
                setMessages(prev => [...prev, msg]);
            }
            // Cập nhật lại listRoomChat (ví dụ unreadCount)
            setListRoomChat((prev) =>
                prev.map((r) =>
                    r._id === msg.roomId && msg.user_id !== user._id
                        ? { ...r, unreadCount: (r.unreadCount || 0) + 1 }
                        : r
                )
            );
            

        };
        const handleTyping = (data) => {
            setTyping(data)
            setTimeout(() => { setTyping(null) }, 2000
            )
        }
        // Đăng ký listener 1 lần
        socket.on("SERVER_RETURN_MESSAGE", handleNewMessage);
        socket.on("SERVER_RETURN_ON_KEY", handleTyping)
        // Cleanup khi component unmount hoặc effect re-run
        return () => {
            socket.off("SERVER_RETURN_MESSAGE", handleNewMessage);
        };
    }, []);

    const handleSubmitChat = async (e) => {
        e.preventDefault();
        handleSendMessage();
        setValueMessage("")
    }

    const handleDeleteMessage = async (id) => {
        const res = await deleteMessageApi(id);
        if (res.deletedCount === 1) {
            setMessages((prev) => prev.filter((msg) => msg._id !== id))
        }

    }
    //End handle chat

    useEffect(() => {
        fetchListRoomChat();
    }, []);

    useEffect(() => {
        fetchMessages();
    }, [idRoomChat])





    return (
        <>
            <div className="grid grid-cols-[2fr_4fr] h-full">
                <div className="border-r border-gray-300 pr-10" >
                    <div className="flex justify-between pt-10 font-semibold text-xl">
                        <div className="">{user.fullname}</div>
                        <button title="Tạo cuộc trò chuyện mới"><FormOutlined /></button>
                    </div>
                    <input
                        placeholder="Tìm kiếm cuộc trò chuyện"
                        className=" my-5 border border-gray-300 rounded-lg px-3 py-2 outline-none w-full"
                    />
                    <div>
                        {
                            listRoomChat.length > 0 ?
                                (
                                    <>
                                        {
                                            listRoomChat.map((item, index) => (
                                                <div key={item._id || index} className="my-5">
                                                    {item.typeRoom === "private" ? (
                                                        <div
                                                            className="flex relative items-center gap-5 cursor-pointer hover:bg-gray-200 px-3 py-2 rounded-sm"
                                                            onClick={() => handleSelectRoom(item._id)}
                                                        >
                                                            {item.users
                                                                .filter(u => u.user_id._id !== user._id) // lọc ra user khác mình
                                                                .map(u => (
                                                                    <>
                                                                        <img
                                                                            src={u.user_id.avatar}
                                                                            className="w-12 h-12 rounded-full object-cover"
                                                                            alt="avatar"
                                                                        />
                                                                        <div className="font-medium">{u.user_id.fullname}</div>
                                                                    </>
                                                                ))}
                                                            {
                                                                item.unreadCount > 0 ? (<><div className="absolute right-0 bg-red-500 w-5 h-5 flex 
                                                                text-xs
                                                                font-bold
                                                                items-center justify-center  text-white rounded-full">{item.unreadCount}</div></>) : (<></>)
                                                            }
                                                        </div>
                                                    ) : (
                                                        <div
                                                            className="flex items-center gap-5 cursor-pointer hover:bg-gray-200 px-3 py-2 rounded-sm"
                                                            onClick={() => handleSelectRoom(item._id)}
                                                        >
                                                            <img
                                                                src={item.avatar || "https://handsontek.net/images/Teams/Group%20Chat%20Images/hero.png"}
                                                                className="w-12 h-12 rounded-full object-cover"
                                                                alt="group-avatar"
                                                            />
                                                            <div className="font-medium">{item.title || "Nhóm chat chưa có tên"}</div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))
                                        }

                                    </>
                                ) : (
                                    <>
                                    </>)
                        }
                    </div>
                </div>
                <div>
                    {
                        idRoomChat ? (
                            <>
                                <div className="flex flex-col h-screen">
                                    {/* Header */}
                                    <div className="pl-5 border-b border-gray-300 p-5 flex-shrink-0">
                                        {currentRoom.typeRoom === "private" ? (currentRoom.users.filter(u => u.user_id._id !== user._id)
                                            .map(u => (<div className="flex items-center gap-3" key={u.user_id._id}>
                                                <img className="w-12 h-12 object-cover rounded-full" src={u.user_id.avatar} alt="" />
                                                <div className="font-semibold">{u.user_id.fullname}</div> </div>))) :
                                            (<div className="flex items-center gap-3">
                                                <img className="w-12 h-12 object-cover rounded-full" src={currentRoom.avatar || "https://handsontek.net/images/Teams/Group%20Chat%20Images/hero.png"} alt="" />
                                                <div className="font-semibold"> {currentRoom.title || "Nhóm chưa có tên"}
                                                </div>
                                            </div>)}
                                    </div>

                                    {/* Danh sách tin nhắn */}
                                    <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-3">
                                        {messages.length > 0 ? (
                                            messages.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className={`flex items-center gap-3 group ${item.user_id === user._id ? "flex-row-reverse" : "flex-row justify-start"}`}
                                                >
                                                    <span className="bg-blue-500 py-1 px-3 rounded-3xl text-white max-w-[60%] break-words">
                                                        {item.message}
                                                    </span>
                                                    <div className="flex flex-row-reverse items-center gap-3 opacity-0 group-hover:opacity-100">
                                                        <span className="text-xs">{new Date(item.createdAt).toLocaleString()}</span>
                                                        {
                                                            item.user_id === user._id ? (<><span className="cursor-pointer" onClick={() => { handleDeleteMessage(item._id) }}><DeleteFilled /></span></>) : (<></>)
                                                        }
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="flex flex-col items-center justify-center mt-10 text-gray-400">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-12 h-12 mb-3"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M7 8h10M7 12h4m1 8.5L5.5 18H4a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1.5L12 20.5z"
                                                    />
                                                </svg>
                                                <p className="italic text-sm">Không có tin nhắn nào</p>
                                            </div>


                                        )}
                                        {typing && typing.user_id !== user._id && typing.idRoomChat === idRoomChat && (
                                            <div className="flex justify-start">
                                                <span className="bg-blue-500 py-1 px-3 rounded-3xl text-white max-w-[40%] italic">
                                                    {typing.fullname || "Đang nhập tin nhắn ..."}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Input ở cuối */}
                                    <form
                                        className="border-t border-gray-300 p-4 flex items-center gap-3 flex-shrink-0"
                                        onSubmit={handleSubmitChat}
                                    >
                                        <span className="text-2xl" onClick={() => setOpenEmotion(!openEmotion)}>
                                            <SmileOutlined />
                                        </span>
                                        <input
                                            value={valueMessage}
                                            placeholder="Nhập tin nhắn..."
                                            className="flex-1 border border-gray-300 rounded-full px-4 py-2 outline-none focus:border-blue-500"
                                            onChange={(e) => handleChangeInput(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="submit"
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition"
                                        >
                                            Gửi
                                        </button>
                                    </form>

                                    {/* Emoji Picker */}
                                    <div className="absolute bottom-[70px]">
                                        <EmojiPicker onEmojiClick={handleEmotion} open={openEmotion} width={300} />
                                    </div>
                                </div>


                            </>
                        ) :
                            (<>
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    {/* Icon */}
                                    <div className="w-16 h-16 flex items-center justify-center border border-gray-100 rounded-full mb-6">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="22"
                                            height="22"
                                            fill="#1677ff"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
                                        </svg>
                                    </div>

                                    {/* Title */}
                                    <h2 className="text-lg font-medium text-gray-800 mb-1">Your messages</h2>
                                    <p className="text-gray-500 mb-5">Send a message to start a chat.</p>

                                    {/* Button */}
                                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md font-medium transition">
                                        Send message
                                    </button>
                                </div>
                            </>)
                    }
                </div>
            </div>
        </>)
}

export default Message;