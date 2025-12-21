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
  const [itemSelected, setItemSelected] = useState("home");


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

        {/* Các thẻ nav */}
        <div className="flex flex-col gap-2">

          {/* Trang chủ */}
          <div
            onClick={() => {
              nav("/");
              setItemSelected("home");
            }}
            className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
      ${itemSelected === "home" ? "text-blue-600 font-bold" : ""}
    `}
          >
            <HomeFilled />
            <span>Trang chủ</span>
          </div>

          {/* Tìm kiếm */}
          <div
            onClick={() => {
              setOpenSearch(!openSearch);
              setItemSelected("search");
            }}
            className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
      ${itemSelected === "search" ? "text-blue-600 font-bold" : ""}
    `}
          >
            <SearchOutlined />
            <span>Tìm kiếm</span>
          </div>

          {/* Thông báo */}
          <div
            onClick={() => {
              nav("/notification");
              setItemSelected("notification");
            }}
            className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
      ${itemSelected === "notification" ? "text-blue-600 font-bold" : ""}
    `}
          >
            <HeartOutlined />
            <span>Thông báo</span>

            {unReadNoti > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs px-2 rounded-full">
                {unReadNoti}
              </span>
            )}
          </div>

          {/* Tin nhắn */}
          <div
            onClick={() => {
              nav("/messages");
              setItemSelected("messages");
            }}
            className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
      ${itemSelected === "messages" ? "text-blue-600 font-bold" : ""}
    `}
          >
            <MessageFilled />
            <span>Tin nhắn</span>
          </div>

          {/* Tạo bài viết */}
          <div
            onClick={() => {
              setOpenNewPost(true);
              setItemSelected("new-post");
            }}
            className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
      ${itemSelected === "new-post" ? "text-blue-600 font-bold" : ""}
    `}
          >
            <VideoCameraAddOutlined />
            <span>Tạo bài viết mới</span>
          </div>

          {/* ĐÃ ĐĂNG NHẬP */}
          {user?._id ? (
            <>
              <div
                onClick={() => {
                  nav(`/profile/${user._id}`);
                  setItemSelected("profile");
                }}
                className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
          ${itemSelected === "profile" ? "text-blue-600 font-bold" : ""}
        `}
              >
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <img
                    src={
                      user.avatar ||
                      "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/2/4/1458351/Ronaldo-1.jpg"
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
                <span>Trang cá nhân</span>
              </div>

              <div
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100"
              >
                <LogoutOutlined />
                <span>Đăng xuất</span>
              </div>
            </>
          ) : (
            <>
              {/* Chưa đăng nhập */}
              <div
                onClick={() => {
                  nav("/login");
                  setItemSelected("login");
                }}
                className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
          ${itemSelected === "login" ? "text-blue-600 font-bold" : ""}
        `}
              >
                <LoginOutlined />
                <span>Đăng nhập</span>
              </div>

              <div
                onClick={() => {
                  nav("/register");
                  setItemSelected("register");
                }}
                className={`flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100
          ${itemSelected === "register" ? "text-blue-600 font-bold" : ""}
        `}
              >
                <UserAddOutlined />
                <span>Đăng ký</span>
              </div>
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
