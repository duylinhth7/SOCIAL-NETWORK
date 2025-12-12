import { useContext, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import Loading from "../components/Loading";
import { useNavigate, useParams } from "react-router-dom";
import { getProfileApi } from "../api/users.api";
import { AnimatePresence } from "framer-motion";
import CreatPost from "../components/CreatPost";
import AllPostProfile from "../components/AllPostProfile";
import { FollowHelper, UnFollowHelper } from "../helpers/Follow.helper";
import { createRoomChatApi, findRoomApi } from "../api/roomChat.api";
import formatHashtags from "../helpers/FormatHastags";

function Profile() {
    const myId = localStorage.getItem("user_id");
    const { user, setUser } = useContext(AuthContext);
    const [userProfile, setUserProfile] = useState(null);
    const params = useParams();
    const nav = useNavigate();
    const user_id = params.id;
    const [trigger, setTrigger] = useState(true);
    const [openNewPost, setOpenNewPost] = useState(false);

    // Fetch API
    const fetchApi = async () => {
        try {
            const res = await getProfileApi(user_id);
            if (res.status === 200) {
                const data = await res.json();
                setUserProfile(data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchApi();
    }, [user_id, trigger]);

    // Follow / Unfollow
    const handleFollow = async () => {
        const status = await FollowHelper(user_id);
        if (status) {
            setTrigger(!trigger);
            setUser((prev) => ({
                ...prev,
                followings: [...prev.followings, user_id],
            }));
        }
    };

    const handleUnFollow = async () => {
        const status = await UnFollowHelper(user_id);
        if (status) {
            setTrigger(!trigger);
            setUser((prev) => ({
                ...prev,
                followings: prev.followings.filter((id) => id !== user_id),
            }));
        }
    };

    // Open private chat
    const handleMessage = async () => {
        const res = await findRoomApi(user_id);
        if (res.status === 404) {
            const createRoomChat = await createRoomChatApi({
                userIds: [user._id, user_id],
                typeRoom: "private",
            });
            if (createRoomChat.status === 201) {
                const newRoom = await createRoomChat.json();
                nav(`/messages/c/${newRoom._id}`);
            }
        } else {
            const room = await res.json();
            nav(`/messages/c/${room._id}`);
        }
    };

    if (!userProfile) return <Loading />;

    return (
        <>
            {/* --- MAIN PROFILE HEADER --- */}
            <div className="pt-16 flex flex-col items-center px-4">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 w-full max-w-3xl">

                    {/* Avatar */}
                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full p-[3px] bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-purple-500">
                        <img
                            className="w-full h-full rounded-full object-cover border-4 border-white"
                            src={userProfile.avatar || "https://via.placeholder.com/150"}
                            alt="avatar"
                        />
                    </div>

                    {/* User Info */}
                    <div className="text-center md:text-left flex flex-col items-center md:items-start">
                        <div className="text-2xl font-semibold">{userProfile.fullname}</div>
                        <div className="text-gray-600">{userProfile.email}</div>

                        {/* Stats */}
                        <div className="flex gap-6 py-3">
                            <span>
                                <b>{userProfile.followers.length}</b> followers
                            </span>
                            <span>
                                <b>{userProfile.followings.length}</b> followings
                            </span>
                        </div>
                        {/* Bio */}
                        <div
                            className="max-w-sm text-gray-800"
                            dangerouslySetInnerHTML={{
                                __html: userProfile.description
                                    ? formatHashtags(userProfile.description)
                                    : "No bio yet"
                            }}
                        ></div>


                        {/* Buttons (Responsive) */}
                        <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full max-w-sm">
                            {userProfile._id === myId ? (
                                <>
                                    <button
                                        className="bg-slate-200 py-2 rounded-lg font-semibold w-full"
                                        onClick={() => nav("/edit-profile")}
                                    >
                                        Chỉnh sửa trang cá nhân
                                    </button>

                                    <button
                                        className="bg-slate-200 py-2 rounded-lg font-semibold w-full"
                                        onClick={() => setOpenNewPost(true)}
                                    >
                                        Đăng bài mới
                                    </button>
                                </>
                            ) : (
                                <>
                                    {userProfile.followers.includes(user._id) ? (
                                        <button
                                            className="bg-slate-200 py-2 px-3 rounded-lg font-semibold w-full"
                                            onClick={handleUnFollow}
                                        >
                                            Đang theo dõi
                                        </button>
                                    ) : (
                                        <button
                                            className="bg-slate-200 py-2 rounded-lg font-semibold w-full"
                                            onClick={handleFollow}
                                        >
                                            Theo dõi
                                        </button>
                                    )}

                                    <button
                                        className="bg-slate-200 py-2 rounded-lg font-semibold w-full"
                                        onClick={handleMessage}
                                    >
                                        Nhắn tin
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- POSTS AREA --- */}
            <div className="p-4 md:p-10 mb-20">
                <AllPostProfile user_id={user_id} />
            </div>

            {/* --- CREATE POST POPUP --- */}
            <AnimatePresence>
                {openNewPost && (
                    <CreatPost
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

export default Profile;
