import { useContext, useEffect, useState } from "react";
import { getPostsApi } from "../api/posts.api";
import {
  CommentOutlined,
  EllipsisOutlined,
  HeartFilled,
  HeartOutlined,
  SendOutlined,
  ShareAltOutlined,
} from "@ant-design/icons";
import PostImages from "./PostImages";
import AuthContext from "../contexts/AuthContext";
import socket from "../socket";
import { motion, AnimatePresence } from "framer-motion";
import PostDetail from "../pages/PostDetail"; // 👈 import thêm dòng này
import { CommentPostHelper, LikePostHelper, UnLikePostHelper } from "../helpers/Post.helper";
import { useNavigate } from "react-router-dom";
import ListFollowing from "./ListUsers";
import formatHashtags from "../helpers/FormatHastags";

function Feed({ user }) {
  const nav = useNavigate()
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 3;

  const [selectedPostId, setSelectedPostId] = useState(null); // state cho popup

  const fetchApi = async () => {
    try {
      const res = await getPostsApi(page, limit, "feed");
      if (!res || !Array.isArray(res)) {
        setHasMore(false);
        return;
      }
      if (res.length < limit) setHasMore(false);
      setData((prev) => [...prev, ...res]);
    } catch (error) {
      console.log(error);
    }
  };


  useEffect(() => {
    if (user) fetchApi()
  }, [page, user]);

  //Dùng để xử lý render lại feed sau khi đăng nhập
  useEffect(() => {
    if (user) {
      setData([]);
      setPage(1);
      setHasMore(true);
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      if (!hasMore) return;
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100
      ) {
        setPage((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasMore]);

  // Comment
  const handleSubmitComment = async (post_id, e) => {
    e.preventDefault();
    const content = e.target.comment.value;
    CommentPostHelper(post_id, content, user);
    e.target.comment.value = ""
  };


  socket.on("SERVER_RETURN_LIKE", (dataServer) => {
    setData((prevData) =>
      prevData.map((item) =>
        item._id === dataServer.post._id ? dataServer.post : item
      )
    );
  });

  socket.on("SERVER_RETURN_UNLIKE", (dataServer) => {
    setData((prevData) =>
      prevData.map((item) =>
        item._id === dataServer.post._id ? dataServer.post : item
      )
    );
  });

  //Open post detail
  const openPostDetail = async (id) => {
    setSelectedPostId(id);
  }

  return (
    <>
      <div className="max-w-xl mx-auto flex flex-col items-center ">
        {data.length > 0 && user ? (
          <>
            {data.map((item, index) => (
              <div
                className="text-center relative max-w-[450px] mb-10"
                key={index}
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    onClick={() => { nav(`/profile/${item.user_id._id}`) }}
                    className="w-8 h-8 object-cover rounded-full cursor-pointer"
                    src={
                      item.user_id.avatar
                        ? item.user_id.avatar
                        : "https://bla.edu.vn/wp-content/uploads/2025/09/avatar-fb.jpg"
                    }
                  />
                  <div className="text-nowrap font-medium">
                    {item.user_id.fullname === user.fullname ? "Bạn" : item.user_id.fullname}
                  </div>
                  <div className="text-sm">
                    {new Date(item.createdAt).toLocaleDateString("vi-VN", {
                      timeZone: "Asia/Ho_Chi_Minh",
                    })}
                  </div>
                  <div className="absolute right-1">
                    <EllipsisOutlined />
                  </div>
                </div>

                {/* Ảnh post */}
                <div
                  className="cursor-pointer"
                  onClick={() => openPostDetail(item._id)} // click show popup
                >
                  {item.images.length > 0 && (
                    <PostImages images={item.images} />
                  )}
                </div>

                <div className="flex gap-2 py-3 text-2xl items-center">
                  {item.likes.includes(user._id) ? (
                    <span
                      className="cursor-pointer text-red-500"
                      onClick={() => {
                        UnLikePostHelper(item._id);
                      }}
                    >
                      <HeartFilled />
                    </span>
                  ) : (
                    <span
                      className="cursor-pointer"
                      onClick={() => {
                        LikePostHelper(item._id);
                      }}
                    >
                      <HeartOutlined />
                    </span>
                  )}
                  <span className="text-base text-center font-semibold">
                    {item.likes.length}
                  </span>
                  <span
                    title="Bình luận"
                    className="cursor-pointer px-4"
                    onClick={() => setSelectedPostId(item._id)} // bấm comment cũng show popup
                  >
                    <CommentOutlined />
                  </span>
                  <span className="cursor-pointer px-4" title="Chia sẻ">
                    <ShareAltOutlined />
                  </span>
                </div>

                <div className="gap-3 text-start">
                  <b>{item.user_id.fullname}</b>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: formatHashtags(item.content)
                    }}
                  ></p>

                </div>
                <form
                  className="py-3 flex"
                  onSubmit={(e) => {
                    handleSubmitComment(item._id, e);
                  }}
                >
                  <input
                    required
                    name="comment"
                    placeholder="Nhập bình luận..."
                    className="w-full border-none outline-none"
                  />
                  <button className="font-bold">
                    <SendOutlined />
                  </button>
                </form>
                <div className="py-4 border-b border-gray-300"></div>
              </div>
            ))}
          </>
        ) : (
          <></>
        )}
      </div>

      {/*Popup detail bài viết */}
      <AnimatePresence>
        {selectedPostId && (
          <PostDetail
            postId={selectedPostId}
            onClose={() => setSelectedPostId(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
export default Feed;
