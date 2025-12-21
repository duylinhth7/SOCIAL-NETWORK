import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { deletePostApi, getCommentApi, getDetailPost, postCommentApi } from "../api/posts.api";
import PostImages from "../components/PostImages";
import { CommentOutlined, DeleteFilled, EditFilled, EllipsisOutlined, HeartFilled, HeartOutlined, PlusCircleOutlined, SendOutlined, ShareAltOutlined, SmileOutlined } from "@ant-design/icons";
import AuthContext from "../contexts/AuthContext";
import EmojiPicker from 'emoji-picker-react';
import { CommentPostHelper, DeleteComment, LikePostHelper, UnLikePostHelper } from "../helpers/Post.helper";
import { Button, Dropdown, Space } from "antd";
import socket from "../socket";

function PostDetail({ postId, onClose }) {
    const params = useParams();
    const post_id = postId || params.id; // hỗ trợ cả từ prop hoặc URL
    const [post, setPost] = useState(null);
    const user_id = localStorage.getItem("user_id")
    const { user } = useContext(AuthContext)

    // Comment
    const limit_comment = 5;
    const [pageComment, setPageComment] = useState(1);
    const [comments, setComments] = useState([]);
    const [hasMore, setHasMore] = useState(true);
    const [openEmotion, setOpenEmotion] = useState(false);
    const [contentComment, setContentComment] = useState('')
    const [trigger, setStrigger] = useState(true);
    const nav = useNavigate();

    // Fetch API
    const fetchApi = async () => {
        const data = await getDetailPost(post_id);
        if (data) setPost(data);
    };
    //Fetch api comment
    const fetchApiComment = async () => {
        const data = await getCommentApi(post_id, pageComment, limit_comment);
        if (data.length < limit_comment) setHasMore(false)
        if (data) setComments((prev) => [...prev, ...data]);
    };
    const handlePageComment = () => {
        setPageComment(pageComment + 1);
    }

    //Submit comment
    const handleSubmit = async (e) => {
        e.preventDefault();
        const content = contentComment;
        const newComment = await CommentPostHelper(post._id, content, user);
        if (newComment) setComments((prev) => [newComment, ...prev]);
        setContentComment("");
        setOpenEmotion(false)
    };

    //Delete Comment
    const handleDeleteComment = async (id) => {
        const res = await DeleteComment(id);
        if (res) {
            setComments((prev) => prev.filter(comment => comment._id !== id));
        }
    }

    // handleEmotion
    const handleEmotion = (e) => {
        const emoji = e.emoji;
        setContentComment(prev => prev + emoji)
    }

    //Fetch
    useEffect(() => {
        fetchApi();
        fetchApiComment();
    }, [pageComment, post_id, trigger]);

    //Fetch Api Delete Post
    const handleDeletePost = async () => {
        const res = await deletePostApi(post_id);

        if (res.acknowledged) {
            onClose()
        }

    }

    const items = [
        {
            key: '1',
            label: <b><i>Tùy chọn bài viết</i></b>,
            disabled: true,
        },
        {
            key: '2',
            label: <b>Xóa bài viết</b>,
            extra: <DeleteFilled style={{ color: "red" }} />,
            onClick: () => { handleDeletePost() }
        },
        {
            key: '3',
            label: <b>Chỉnh sửa bài viết</b>,
            extra: <EditFilled style={{ color: "blue" }} />
        }
    ];

    //Socket like
    socket.on("SERVER_RETURN_LIKE", (dataServer) => {
        setStrigger(!trigger)
    });

    socket.on("SERVER_RETURN_UNLIKE", (dataServer) => {
        setStrigger(!trigger)
    });


    console.log(post)
    return (
        <AnimatePresence>
            {post && (
                <motion.div
                    className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-white rounded-sm shadow-lg w-[1000px] h-[600px] relative"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <button
                            onClick={onClose}
                            className="absolute right-3 top-3 text-gray-600 hover:text-black z-[9999]"
                        >
                            ✕
                        </button>
                        <div className="grid grid-cols-2">

                            {/* Cột bên trái */}
                            <div className="px-6 py-5">
                                {post.images.length > 0 && (
                                    <PostImages images={post.images} />
                                )}
                            </div>

                            {/* Cột bên phải */}
                            <div className="relative flex flex-col h-[600px]">
                                <div className="py-5 flex items-center gap-4 border-b relative">
                                    <img className="w-8 h-8 rounded-full object-cover" src={post.user_id.avatar} />
                                    <div className="font-semibold">{post.user_id.fullname}</div>

                                    {/*Phần option bài post*/}
                                    {
                                        user_id === post.user_id._id ? (<>
                                            <div className="absolute right-10 font-bold text-2xl cursor-pointer">
                                                <Dropdown menu={{ items }}>
                                                    <Space><EllipsisOutlined /></Space>
                                                </Dropdown>
                                            </div>
                                        </>) : (
                                            <>
                                                <div className="text-sm italic text-gray-900">{user.followings.includes(post.user_id._id) ? "đang theo dõi" : " chưa theo dõi"}</div>
                                            </>)
                                    }

                                </div>

                                {/* Phần comment */}
                                <div className="flex-1 overflow-y-scroll px-5 overflow-hidden max-h-[350px]">
                                    {
                                        comments.length > 0 ? (
                                            <>
                                                <div className="pb-5">
                                                    {
                                                        comments.map((item, index) => (
                                                            <div className="py-4" key={index}>
                                                                <div
                                                                    className="flex items-center gap-3 cursor-pointer"
                                                                    onClick={() => nav(`/profile/${item.user_id._id}`, onClose())}
                                                                >
                                                                    <img
                                                                        className="w-8 h-8 rounded-full object-cover"
                                                                        src={item.user_id.avatar || ""}
                                                                    />
                                                                    <div className="font-semibold text-sm">
                                                                        {item.user_id.fullname === user.fullname ? "Bạn" : item.user_id.fullname}
                                                                    </div>
                                                                    <p className={`max-w-[350px] break-words ${item.toxic ? "line-through" : ""}`}>{item.content}</p>
                                                                </div>

                                                                {/* Cảnh báo toxic */}
                                                                {item.toxic && (
                                                                    <div className="pl-10 mt-1">
                                                                        <div className="inline-flex items-center gap-2 px-3 py-1 text-xs text-red-500 bg-red-50 rounded-full border border-red-200">
                                                                            <span>⚠️</span>
                                                                            <span>Nội dung bị ẩn do vi phạm tiêu chuẩn cộng đồng</span>
                                                                        </div>
                                                                    </div>

                                                                )}

                                                                <div className="flex justify-between items-center pt-2">
                                                                    <span className="text-xs text-gray-500 pl-10">
                                                                        {new Date(item.createdAt).toLocaleString()}
                                                                    </span>
                                                                    {item.user_id._id === user._id && (
                                                                        <div
                                                                            className="text-xs text-red-600 cursor-pointer"
                                                                            onClick={() => handleDeleteComment(item._id)}
                                                                        >
                                                                            <DeleteFilled />
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ))
                                                    }

                                                    <div hidden={!hasMore} onClick={() => { handlePageComment() }} className="text-center text-2xl cursor-pointer"><PlusCircleOutlined /></div>
                                                </div>
                                            </>
                                        ) : (<>
                                            <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-12 w-12 mb-3"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth={2}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.84L3 20l1.84-5.16A7.963 7.963 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                                    />
                                                </svg>
                                                <p className="text-lg font-semibold">Chưa có bình luận nào</p>
                                                <p className="text-sm text-gray-500">Hãy là người đầu tiên để lại bình luận!</p>
                                            </div>

                                        </>)
                                    }
                                </div>

                                {/* End comment */}

                                {/* Phần Like share - button... */}
                                <div className=" absolute bottom-4 left-0 w-full bg-white border-t">
                                    <div className="text-2xl pb-3">
                                        {post.likes.includes(user_id) ? (
                                            <span
                                                onClick={() => {
                                                    UnLikePostHelper(post_id);
                                                }}
                                                className="cursor-pointer text-red-500 "
                                            >
                                                <HeartFilled />
                                            </span>
                                        ) : (
                                            <span
                                                onClick={() => {
                                                    LikePostHelper(post_id);
                                                }}
                                                className="cursor-pointer text-2xl"
                                            >
                                                <HeartOutlined />
                                            </span>
                                        )}
                                        <label
                                            htmlFor="comment"
                                            className="cursor-pointer px-4"
                                        >
                                            <CommentOutlined />
                                        </label>
                                        <span className="cursor-pointer px-4">
                                            <ShareAltOutlined />
                                        </span>
                                    </div>
                                    <div className="border-b pb-3">
                                        <div className="font-bold">{post.likes.length} lượt thích</div>
                                        <span className="text-xs text-gray-500">
                                            Ngày đăng -
                                            {new Date(post.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    <form className="pt-3 flex justify-between pr-4" onSubmit={handleSubmit}>
                                        <span className="text-2xl" onClick={() => { setOpenEmotion(!openEmotion) }}><SmileOutlined /></span>
                                        <input required id="comment" name="comment" placeholder="Thêm bình luận..." className="w-[80%] border-none outline-none" value={contentComment} onChange={(e) => { setContentComment(e.target.value) }} />
                                        <button className="text-blue-500 font-semibold">
                                            <SendOutlined />
                                        </button>
                                    </form>
                                </div>
                                <div className="absolute bottom-[50px]"><EmojiPicker onEmojiClick={(e) => { handleEmotion(e) }} open={openEmotion} width={300} /></div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )
            }
        </AnimatePresence >
    );
}

export default PostDetail;
