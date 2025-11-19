import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EmojiPicker from "emoji-picker-react";
import { MinusOutlined, SmileOutlined } from "@ant-design/icons";
import { createPostApi } from "../api/posts.api";
import { message } from "antd";

function CreatePost({ onClose, user, setTrigger, trigger }) {
    const [images, setImages] = useState([]);
    const [content, setContent] = useState("");
    const [messageApi, contextHolder] = message.useMessage();


    // Xử lý khi chọn ảnh
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => ({
            file,
            url: URL.createObjectURL(file),
        }));
        setImages(prev => [...prev, ...newImages]);
    };


    // Xử lý xóa ảnh khỏi danh sách
    const handleRemoveImage = (url) => {
        setImages(prev => prev.filter(img => img.url !== url));
    };

    //Icon
    const [openEmotion, setOpenEmotion] = useState(false);
    const handleEmotion = (e) => {
        const emoji = e.emoji;
        setContent(prev => prev + emoji)
    }

    // Submit post
    const handleSubmit = async (e) => {
        e.preventDefault();
        const postData = {
            content,
            visibility: "public",
            images: images
        };

        const res = await createPostApi(postData);
        setTrigger(!trigger)
        if (res) {
            messageApi.open({
                type: "success",
                content: "Đăng bài mới thành công!"
            })
            onClose();
        }   

    };

    return (
        <>
            {contextHolder}
            <AnimatePresence>
                <motion.div
                    className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="bg-white rounded-md shadow-lg w-[1000px] h-[600px] relative overflow-hidden"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Nút đóng */}
                        <button
                            onClick={onClose}
                            className="absolute right-3 top-3 text-gray-600 hover:text-black z-[9999]"
                        >
                            ✕
                        </button>
                        <div className="text-center pt-2 font-semibold">Tạo bài đăng mới</div>
                        <div className="grid grid-cols-2 h-full py-5">
                            {/* LEFT: Ảnh */}
                            <div className="border-r flex flex-col items-center justify-center p-4 overflow-y-auto">
                                {images.length > 0 ? (
                                    <div className="grid grid-cols-2 gap-4 w-full">
                                        {images.map((img, idx) => (
                                            <div key={idx} className="relative group">
                                                <img
                                                    src={img.url}
                                                    alt="preview"
                                                    className="rounded-md object-cover w-full h-48"
                                                />
                                                <button
                                                    className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                                                    onClick={() => handleRemoveImage(img.url)}
                                                >
                                                    <MinusOutlined />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-400 w-full h-64 rounded-md cursor-pointer hover:bg-gray-50">
                                        {/* <ImagePlus className="text-gray-500 mb-2" size={40} /> */}
                                        <span className="text-gray-600 font-medium">Thêm ảnh</span>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                                {images.length > 0 && (
                                    <label className="mt-4 text-blue-600 font-semibold cursor-pointer hover:underline">
                                        + Thêm ảnh khác
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                            </div>

                            {/* RIGHT: Nội dung */}
                            <div className="flex flex-col justify-between p-6">
                                <div className="flex items-center gap-2 mb-5">
                                    <img className="w-14 h-14 rounded-full object-cover" src={user.avatar || ""} />
                                    <span className="font-medium">{user.fullname}</span>
                                </div>
                                <form onSubmit={handleSubmit} className="flex flex-col h-full relative">
                                    <textarea
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        placeholder="Bạn đang nghĩ gì..."
                                        className="flex-1 resize-none border-none outline-none text-lg text-gray-700"
                                    />
                                    <span className="text-2xl absolute bottom-20 right-0 cursor-pointer" onClick={() => { setOpenEmotion(!openEmotion) }}><SmileOutlined /></span>
                                    <div className="absolute bottom-[120px] right-0" ><EmojiPicker onEmojiClick={(e) => { handleEmotion(e) }} open={openEmotion} width={300} height={400} /></div>
                                    <button
                                        type="submit"
                                        className="bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
                                    >
                                        Đăng bài
                                    </button>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </AnimatePresence>
        </>
    );
}

export default CreatePost;
