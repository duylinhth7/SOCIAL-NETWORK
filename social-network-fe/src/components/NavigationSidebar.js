import { useContext, useEffect, useState } from "react";
import {
  HeartOutlined,
  HomeFilled,
  LoginOutlined,
  LogoutOutlined,
  MessageFilled,
  SearchOutlined,
  UserAddOutlined,
  VideoCameraAddOutlined,
} from "@ant-design/icons";
import { AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AuthContext from "../contexts/AuthContext";
import { message } from "antd";
import { NotificationContext } from "../contexts/Notification.Context";
import SearchPanel from "./SearchPanel";
import MobileNav from "./MobileNav";
import CreatePost from "./CreatPost";

function NavigationSidebar() {
  const { user, setUser } = useContext(AuthContext);
  const { notification } = useContext(NotificationContext);
  const [messageApi, contextHolder] = message.useMessage();
  const [unReadNoti, setUnReadNoti] = useState(0);
  const [openSearch, setOpenSearch] = useState(false);
  const nav = useNavigate();
  const [openNewPost, setOpenNewPost] = useState(false);
  const [trigger, setTrigger] = useState(true);


  useEffect(() => {
    setUnReadNoti(notification.filter((item) => !item.isRead).length);
  }, [notification]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    messageApi.open({ type: "success", content: "Đăng xuất thành công!" });
    setUser(null);
    nav("/login");
  };

  const NavItem = ({ icon, label, onClick, badge }) => (
    <div
      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100 cursor-pointer relative"
      onClick={onClick}
    >
      <div className="text-xl text-blue-500">{icon}</div>
      <span className="text-gray-700 font-medium">{label}</span>

      {badge && (
        <span className="absolute top-1 right-3 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
          {badge}
        </span>
      )}
    </div>
  );

  return (
    <>
      {contextHolder}

      {/* Sidebar full — chỉ hiện trên PC */}
      <div className="hidden lg:block w-60 min-h-screen bg-white shadow-lg sticky top-0 p-5 flex flex-col">
        <h3 className="font-bold text-2xl text-blue-500 mb-8 text-center">
          Social Network
        </h3>

        <div className="flex flex-col gap-2">
          <NavItem
            icon={<HomeFilled />}
            label="Trang chủ"
            onClick={() => nav("/")}
          />

          <NavItem
            icon={<SearchOutlined />}
            label="Tìm kiếm"
            onClick={() => setOpenSearch(!openSearch)}
          />

          <NavItem
            icon={<HeartOutlined />}
            label="Thông báo"
            badge={unReadNoti > 0 ? unReadNoti : null}
            onClick={() => nav("/notification")}
          />

          <NavItem
            icon={<MessageFilled />}
            label="Tin nhắn"
            onClick={() => nav("/messages")}
          />
          <NavItem
            icon={<VideoCameraAddOutlined />}
            label="Tạo bài viết mới "
            onClick={() => {setOpenNewPost(true)}}
          />

          {user?._id ? (
            <>
              <NavItem
                icon={
                  <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-200">
                    <img
                      src={
                        user.avatar ||
                        "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/2/4/1458351/Ronaldo-1.jpg"
                      }
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                }
                label="Trang cá nhân"
                onClick={() => nav(`/profile/${user._id}`)}
              />

              <NavItem
                icon={<LogoutOutlined />}
                label="Đăng xuất"
                onClick={handleLogout}
              />
            </>
          ) : (
            <>
              <NavItem
                icon={<LoginOutlined />}
                label="Đăng nhập"
                onClick={() => nav("/login")}
              />
              <NavItem
                icon={<UserAddOutlined />}
                label="Đăng ký"
                onClick={() => nav("/register")}
              />
            </>
          )}
        </div>
      </div>

      {/* Mobile nav */}
      <MobileNav open={openSearch} setOpen={setOpenSearch} openNewPost={openNewPost} setOpenNewPost={setOpenNewPost} />

      {/* Search Panel */}
      <SearchPanel open={openSearch} setOpen={setOpenSearch} />
      {/* --- CREATE POST POPUP --- */}
      <AnimatePresence>
        {openNewPost && (
          <CreatePost
            onClose={() => setOpenNewPost(false)}
            user={user}
            trigger={trigger}
            setTrigger={setTrigger}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default NavigationSidebar;
