import { FormOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

function RoomList({ listRoomChat, user }) {
  const navigate = useNavigate();
  const handleSelectRoom = (id) => {
    navigate(`/messages/c/${id}`);
  };

  return (
    <div className="border-r border-gray-300 pr-10">
      <div className="flex justify-between pt-10 font-semibold text-xl">
        <div>{user.fullname}</div>
        <button title="Tạo cuộc trò chuyện mới">
          <FormOutlined />
        </button>
      </div>

      <input
        placeholder="Tìm kiếm cuộc trò chuyện"
        className="my-5 border border-gray-300 rounded-lg px-3 py-2 outline-none w-full"
      />

      <div>
        {listRoomChat.length > 0 &&
          listRoomChat.map((item) => (
            <div
              key={item._id}
              onClick={() => handleSelectRoom(item._id)}
              className="flex items-center gap-5 cursor-pointer hover:bg-gray-200 px-3 py-2 rounded-sm"
            >
              {item.typeRoom === "private" ? (
                item.users
                  .filter((u) => u.user_id._id !== user._id)
                  .map((u) => (
                    <>
                      <img
                        src={u.user_id.avatar}
                        className="w-12 h-12 rounded-full object-cover"
                        alt=""
                      />
                      <div className="font-medium">{u.user_id.fullname}</div>
                    </>
                  ))
              ) : (
                <>
                  <img
                    src={item.avatar || "https://handsontek.net/images/Teams/Group%20Chat%20Images/hero.png"}
                    className="w-12 h-12 rounded-full object-cover"
                    alt=""
                  />
                  <div className="font-medium">{item.title || "Nhóm chưa có tên"}</div>
                </>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}

export default RoomList;
