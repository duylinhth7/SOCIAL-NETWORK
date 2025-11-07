import { useContext, useEffect, useState } from "react";
import { getListRoomChatApi } from "../api/roomChat.api";
import AuthContext from "../contexts/AuthContext";
import { FormOutlined, SmileOutlined } from "@ant-design/icons";
import { getMessagesApi } from "../api/chat.api";
import EmojiPicker from "emoji-picker-react";

function Message() {
    const { user } = useContext(AuthContext)
    const [listRoomChat, setListRoomChat] = useState([]);
    const [idRoomChat, setIdRoomChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [openEmotion, setOpenEmotion] = useState(false);
    const [valueMessage, setValueMessage] = useState("");
    const fetchListRoomChat = async () => {
        const data = await getListRoomChatApi();
        if (data) setListRoomChat(data)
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

    const handleSubmitChat = async (e) => {
        e.preventDefault()
        console.log(valueMessage)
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
                                                            className="flex items-center gap-5 cursor-pointer hover:bg-gray-200 px-3 py-2 rounded-sm"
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
                                <div className="flex flex-col h-full">
                                    {/* Header */}
                                    <div className="pl-5 border-b border-gray-300 p-5 flex-shrink-0">
                                        {currentRoom.typeRoom === "private" ? (
                                            currentRoom.users
                                                .filter(u => u.user_id._id !== user._id)
                                                .map(u => (
                                                    <div className="flex items-center gap-3" key={u.user_id._id}>
                                                        <img
                                                            className="w-12 h-12 object-cover rounded-full"
                                                            src={u.user_id.avatar}
                                                            alt=""
                                                        />
                                                        <div className="font-semibold">{u.user_id.fullname}</div>
                                                    </div>
                                                ))
                                        ) : (
                                            <div className="flex items-center gap-3">
                                                <img
                                                    className="w-12 h-12 object-cover rounded-full"
                                                    src={
                                                        currentRoom.avatar ||
                                                        "https://handsontek.net/images/Teams/Group%20Chat%20Images/hero.png"
                                                    }
                                                    alt=""
                                                />
                                                <div className="font-semibold">
                                                    {currentRoom.title || "Nhóm chưa có tên"}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Danh sách tin nhắn */}
                                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                        {messages.map((msg, index) => (
                                            <div
                                                key={index}
                                                className={`flex ${msg.sender._id === user._id ? "justify-end" : "justify-start"
                                                    }`}
                                            >
                                                <div
                                                    className={`px-4 py-2 rounded-2xl max-w-xs ${msg.sender._id === user._id
                                                        ? "bg-blue-500 text-white"
                                                        : "bg-gray-200 text-gray-800"
                                                        }`}
                                                >
                                                    {msg.content}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Input ở cuối */}
                                    <form className="border-t border-gray-300 p-4 flex items-center gap-3 flex-shrink-0" onSubmit={handleSubmitChat}>
                                        <span className="text-2xl" onClick={() => { setOpenEmotion(!openEmotion) }}><SmileOutlined /></span>
                                        <input
                                            value={valueMessage}
                                            placeholder="Nhập tin nhắn..."
                                            className="flex-1 border border-gray-300 rounded-full px-4 py-2 outline-none focus:border-blue-500"
                                            onChange={(e) => {setValueMessage(e.target.value)}}
                                            required
                                        />
                                        <button
                                            type="submit"
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition"
                                        >
                                            Gửi
                                        </button>
                                    </form>
                                    <div className="absolute bottom-[50px]"><EmojiPicker onEmojiClick={(e) => { handleEmotion(e) }} open={openEmotion} width={300} /></div>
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