import {
  HomeFilled,
  HeartOutlined,
  MessageFilled,
  SearchOutlined,
  UserOutlined,
  VideoCameraFilled,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../contexts/AuthContext";

export default function MobileNav({ open, setOpen, openNewPost, setOpenNewPost }) {
  const { user } = useContext(AuthContext);
  const nav = useNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full bg-white shadow-lg border-t 
                flex justify-around py-3 z-[999] lg:hidden">
      <HomeFilled
        className="text-2xl"
        onClick={() => nav("/")}
      />

      <SearchOutlined
        className="text-2xl"
        onClick={() => setOpen(!open)}
      />

      <HeartOutlined
        className="text-2xl"
        onClick={() => nav("/notification")}
      />

      <MessageFilled
        className="text-2xl"
        onClick={() => nav("/messages")}
      />

      <VideoCameraFilled
        className="text-2xl"
        onClick={() => {setOpenNewPost(!openNewPost)}}
      />

      {user?._id ? (
        <img
          src={user.avatar}
          className="w-8 h-8 rounded-full object-cover"
          onClick={() => nav(`/profile/${user._id}`)}
        />
      ) : (
        <UserOutlined
          className="text-2xl"
          onClick={() => nav("/login")}
        />
      )}
    </div>
  );
}
