import { useEffect, useState } from "react";
import { getPostInProfileApi } from "../api/posts.api";
import { HeartFilled } from "@ant-design/icons";
import { AnimatePresence } from "framer-motion";
import PostDetail from "../pages/PostDetail";

function AllPostProfile({ user_id }) {
    const limit = 8;
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [selectedPostId, setSelectedPostId] = useState(null); // state cho popup

    const fetchApi = async () => {
        try {
            const res = await getPostInProfileApi(user_id, limit, page);
            if (res.status === 200) {
                const data = await res.json();
                if (data.length < limit) setHasMore(false);
                // append nếu page > 1, reset nếu page = 1
                setPosts(prev => (page === 1 ? data : [...prev, ...data]));
            }
        } catch (error) {
            console.error(error);
        }
    };

    // Khi user_id thay đổi → reset posts, page, hasMore
    useEffect(() => {
        setPosts([]);
        setPage(1);
        setHasMore(true);
    }, [user_id]);

    // fetch khi page thay đổi hoặc user_id reset page = 1
    useEffect(() => {
        fetchApi();
    }, [page, user_id]);

    // Infinite scroll
    useEffect(() => {
        const handleScroll = () => {
            if (!hasMore) return;
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
                setPage(prev => prev + 1);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [hasMore]);

    return (
        <>
            {posts.length > 0 ? (
                <div className="grid grid-cols-4 gap-1 z-10" >
                    {posts.map(item => (
                        <div key={item._id} className="cursor-pointer relative group z-10" onClick={() => setSelectedPostId(item._id)}>
                            <img
                                className="h-full object-cover rounded-md"
                                src={item.images[0] || "https://res.cloudinary.com/deziatnfc/image/upload/v1760972391/social-network/o1lgff30g0wuylcetoi6.jpg"}
                                loading="lazy"
                            />
                            <div className="absolute w-full h-full top-0 left-0 z-50 bg-black/35 flex items-center justify-center text-white gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <HeartFilled className="transition-transform duration-300 group-hover:scale-125" style={{ fontSize: "1.5rem" }} />
                                <span>{item.likes.length}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-16 w-16 mb-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 8c-1.657 0-3 1.343-3 3v4h6v-4c0-1.657-1.343-3-3-3zM12 4a8 8 0 100 16 8 8 0 000-16z"
                        />
                    </svg>
                    <p className="text-lg font-medium">Chưa có bài viết nào</p>
                </div>
            )}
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

export default AllPostProfile;
