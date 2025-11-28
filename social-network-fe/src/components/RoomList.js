import { FormOutlined, UsergroupAddOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Input, message, Modal, Select } from "antd"
import { getFollowingsApi } from "../api/users.api";
import { createRoomChatApi } from "../api/roomChat.api";

function RoomList({ listRoomChat, user }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [loadingButton, setLoadingButtton] = useState(false)
  const [openModal, setOpenModal] = useState(false);
  const [titleNewGroup, setTitleNewGroup] = useState("");
  const [membersNewGroup, setMembersNewGroup] = useState([]);
  const [usersFollowing, setUsersFollowing] = useState([]);
  const navigate = useNavigate();
  const handleSelectRoom = (id) => {
    navigate(`/messages/c/${id}`);
  };

  //Thêm phòng chat mới
  const fetchApiGetUsers = async () => {
    const data = await getFollowingsApi();
    if (data) setUsersFollowing(data);
  }
  useEffect(() => {
    if (openModal) {
      fetchApiGetUsers()
    }
  }, [openModal])


  const handleCreateRoom = async () => {
    setLoadingButtton(true);
    if (membersNewGroup.length === 0) {
      messageApi.open({
        type: "error",
        content: "Vui lòng chọn thành viên nhóm!"
      });
      return;
    };
    let finalMemers = membersNewGroup;
    finalMemers.push(user._id)
    finalMemers = [...membersNewGroup].reverse();
    const data = {
      title: titleNewGroup === "" ? `Nhóm chưa có tên - ${Date.now()}` : titleNewGroup,
      userIds: finalMemers,
      typeRoom: "group"
    }
    const res = await createRoomChatApi(data);
    if(res.status === 201){
      setTitleNewGroup("");
      setMembersNewGroup([]);
      setLoadingButtton(false);
      setOpenModal(false)
      messageApi.open({
        type: "success",
        content: "Tạo nhóm chat mới thành công!"
      });
    };
  }

  return (
    <>
      {contextHolder}
      <div className="border-r border-gray-300 pr-10">
        <div className="flex justify-between pt-10 font-semibold text-xl">
          <div>{user.fullname}</div>
          <button title="Tạo cuộc trò chuyện mới" onClick={() => { setOpenModal(!openModal) }}>
            <UsergroupAddOutlined />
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

      {/* Modal Ant */}
      <Modal open={openModal}
        title="Tạo nhóm Chat mới"
        onCancel={() => setOpenModal(false)}
        footer={null}
      >
        <Input placeholder="Tên nhóm" className="mb-3" onChange={(e) => { setTitleNewGroup(e.target.value) }} />
        <Select mode="multiple"
          placeholder="Chọn thành viên"
          value={membersNewGroup}
          onChange={setMembersNewGroup}
          className="w-full h-auto"
          options={usersFollowing.map((u) => ({
            value: u._id,
            label: (
              <div className="flex items-center gap-2">
                <img
                  src={u.avatar}
                  alt=""
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span>{u.fullname}</span>
              </div>
            ),
          }))}
        />
        <div className="mt-5 flex justify-end">
          <Button type="primary" 
          loading={loadingButton}
          onClick={handleCreateRoom}>
            Tạo mới
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default RoomList;
