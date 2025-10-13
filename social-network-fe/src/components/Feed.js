import { useContext, useEffect, useState } from "react";
import { getPostsApi } from "../api/posts.api";
import { CommentOutlined, DashOutlined, EllipsisOutlined, HeartFilled, HeartOutlined, SendOutlined } from '@ant-design/icons';
import PostImages from "./PostImages";
import AuthContext from "../contexts/AuthContext";
import socket from "../socket";
import { useNavigate } from "react-router-dom";

function Feed() {
    const { user, setUser } = useContext(AuthContext);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const nav = useNavigate()
    const limit = 3;
    const fetchApi = async () => {
        try {
            const res = await getPostsApi(page, limit, "feed");
            if (!res || !Array.isArray(res)) {
                console.warn("getPostsApi không trả về mảng:", res);
                setHasMore(false);
                return;
            }
            if (res.length < limit) setHasMore(false);
            setData(prev => [...prev, ...res]);

        } catch (error) {
            console.log(error)
        }
    };
    useEffect(() => {
        if (user) {
            fetchApi();
        }
    }, [page, user]);

    useEffect(() => {
        const handleScroll = () => {
            if (!hasMore) return;
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
                // gần cuối trang, load page tiếp theo
                setPage(prev => prev + 1);
            };
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [hasMore])

    //Comment
    const handleSubmitComment = async (post_id, e) => {
        e.preventDefault();
        const value = e.target.comment.value;
        console.log(post_id);
        console.log(value)
    }
    //End comment

    //Like
    const handleLike = async (post_id) => {
        socket.emit("CLIENT_LIKE_POST", {
            user, post_id
        });
    }

    socket.on("SERVER_RETURN_LIKE", (dataServer) => {
        setData((prevData) =>
            prevData.map((item) =>
                item._id === dataServer.post._id ? dataServer.post : item
            )
        );

    })
    //End Like

    //Like
    const handleUnLike = async (post_id) => {
        socket.emit("CLIENT_UNLIKE_POST", {
            user, post_id
        });
    }

    socket.on("SERVER_RETURN_UNLIKE", (dataServer) => {
        setData((prevData) =>
            prevData.map((item) =>
                item._id === dataServer.post._id ? dataServer.post : item
            )
        );

    })
    //End Like
    return (
        <>
            <div className="max-w-xl mx-auto">
                {
                    data.length > 0 && user ?
                        (<>
                            {
                                data.map((item, index) => (
                                    <div className="text-center relative max-w-[450px] mb-10" key={index}>
                                        <div className="flex items-center gap-3 mb-3">
                                            <img className="max-w-8 max-h-8 rounded-full" src={item.user_id.avatar ? item.user_id.avatar : "https://bla.edu.vn/wp-content/uploads/2025/09/avatar-fb.jpg"} />
                                            <div className="text-nowrap font-medium">{item.user_id.fullname}</div>
                                            <div className="text-sm">  {new Date(item.createdAt).toLocaleDateString("vi-VN", {
                                                timeZone: "Asia/Ho_Chi_Minh",
                                            })}</div>
                                            <div className="absolute right-1"><EllipsisOutlined /></div>
                                        </div>
                                        <div>
                                            {
                                                item.images.length > 0 ?
                                                    (<>
                                                        <PostImages images={item.images} />
                                                    </>)
                                                    :
                                                    (<></>)
                                            }
                                        </div>
                                        <div className="flex gap-2 py-3 text-2xl items-center">
                                            {
                                                item.likes.includes(user._id) ?
                                                    (<span className="cursor-pointer text-red-500" onClick={() => { handleUnLike(item._id) }}><HeartFilled /></span>)
                                                    : (<span className="cursor-pointer" onClick={() => { handleLike(item._id) }}><HeartOutlined /></span>)
                                            }
                                            <span className="text-base text-center font-semibold">{item.likes.length}</span>
                                            <span className="cursor-pointer px-4" onClick={() => {nav(`/post/${item._id}`)}}><CommentOutlined /></span>
                                            <span className="cursor-pointer px-4"><SendOutlined /></span>
                                        </div>
                                        <div className="flex gap-3">
                                            <b>{item.user_id.fullname}</b>
                                            <p>{item.content}</p>
                                        </div>
                                        <form className="py-3 flex" onSubmit={(e) => { handleSubmitComment(item._id, e) }}>
                                            <input required name="comment" placeholder="Nhập bình luận..." className="w-full border-none outline-none" />
                                            <button className="font-bold">
                                                Gửi
                                            </button>
                                        </form>
                                        <div className=" py-4 border-b border-gray-300"></div>
                                    </div>
                                ))
                            }
                        </>)
                        :
                        (<></>)
                }
            </div>
        </>
    )
}
export default Feed;