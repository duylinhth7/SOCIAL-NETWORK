import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { getCommentApi, getDetailPost, postCommentApi } from "../api/posts.api";
import PostImages from "../components/PostImages";
import { CommentOutlined, DeleteFilled, HeartFilled, HeartOutlined, PlusCircleOutlined, SendOutlined, SmileOutlined } from "@ant-design/icons";
import AuthContext from "../contexts/AuthContext";
import EmojiPicker from 'emoji-picker-react';
import { CommentPostHelper, DeleteComment } from "../helpers/Post.helper";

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
        if (newComment) setComments((prev) => [...prev, newComment]);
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

    useEffect(() => {
        fetchApi();
        fetchApiComment();
    }, [pageComment, post_id]);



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
                                <div className="py-5 flex items-center gap-4 border-b">
                                    <img className="max-w-8 max-h-8 rounded-full" src={post.user_id.avatar ? post.user_id.avatar : ""} />
                                    <div className="font-semibold">{post.user_id.fullname}</div>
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
                                                                <div className="flex items-center gap-3 " >
                                                                    <img className="max-w-8 max-h-8 rounded-full" src={item.user_id.avatar || ""} />
                                                                    <div className="font-semibold text-sm">{item.user_id.fullname === user.fullname ? "Bạn" : item.user_id.fullname}</div>
                                                                    <p className="max-w-[350px] break-words">{item.content}</p>
                                                                </div>
                                                                <div className="flex justify-between items-center pt-2">
                                                                    <span className="text-xs text-gray-500 pl-10">
                                                                        {new Date(item.createdAt).toLocaleString()}
                                                                    </span>
                                                                    {
                                                                        item.user_id._id === user._id ? (<div className="text-xs text-red-600 cursor-pointer"
                                                                            onClick={() => { handleDeleteComment(item._id) }}
                                                                        ><DeleteFilled /></div>) : (<></>)
                                                                    }
                                                                </div>
                                                            </div>
                                                        ))
                                                    }
                                                    <div hidden={!hasMore} onClick={() => { handlePageComment() }} className="text-center text-2xl cursor-pointer"><PlusCircleOutlined /></div>
                                                </div>
                                            </>
                                        ) : (<>
                                            <div className="font-bold text-center pt-10">KHÔNG CÓ COMMENT</div>
                                        </>)
                                    }
                                </div>

                                {/* End comment */}

                                {/* Phần Like share - button... */}
                                <div className=" absolute bottom-4 left-0 w-full bg-white border-t">
                                    <div className="text-2xl pb-3">
                                        {post.likes.includes(user_id) ? (
                                            <span
                                                className="cursor-pointer text-red-500 "
                                            >
                                                <HeartFilled />
                                            </span>
                                        ) : (
                                            <span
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
                                            <SendOutlined />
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
                                        <span className="text-2xl" onClick={() => {setOpenEmotion(!openEmotion)}}><SmileOutlined /></span>
                                        <input required id="comment" name="comment" placeholder="Thêm bình luận..." className="w-[80%] border-none outline-none" value={contentComment} onChange={(e) => {setContentComment(e.target.value)}} />
                                        <button className="text-blue-500 font-semibold">Gửi</button>
                                    </form>
                                </div>
                                <div><EmojiPicker onEmojiClick={(e) => {handleEmotion(e)}} open={openEmotion} width={300} className="absolute bottom-[50px]"/></div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default PostDetail;
