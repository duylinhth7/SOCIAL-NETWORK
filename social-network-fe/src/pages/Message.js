import { useState, useEffect, useContext } from "react";
import { getListRoomChatApi } from "../api/roomChat.api";
import AuthContext from "../contexts/AuthContext";
import { useParams } from "react-router-dom";
import RoomList from "../components/RoomList";
import ChatBox from "../components/ChatBox";

function Message() {
    const { user } = useContext(AuthContext);
    const [listRoomChat, setListRoomChat] = useState([]);
    const { roomId } = useParams(); //
    useEffect(() => {
        const fetchList = async () => {
            const data = await getListRoomChatApi();
            if (data) setListRoomChat(data);
        };
        fetchList();
    }, []);

    const currentRoom = listRoomChat.find((r) => r._id === roomId);

    return (
        <div className="grid grid-cols-[2fr_4fr] h-full">
            <RoomList listRoomChat={listRoomChat} user={user} />
            {roomId ? (
                <ChatBox room={currentRoom} user={user} />
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <h2 className="text-lg font-medium text-gray-800 mb-1">Your messages</h2>
                    <p className="text-gray-500 mb-5">Send a message to start a chat.</p>
                </div>
            )}
        </div>
    );
}

export default Message;
