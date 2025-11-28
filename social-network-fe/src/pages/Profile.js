import { useContext, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import Loading from "../components/Loading";
import { useNavigate, useParams } from "react-router-dom"
import { getProfileApi } from "../api/users.api";
import { AnimatePresence } from "framer-motion";
import CreatPost from "../components/CreatPost";
import AllPostProfile from "../components/AllPostProfile";
import { FollowHelper, UnFollowHelper } from "../helpers/Follow.helper";
import { createRoomChatApi, findRoomApi } from "../api/roomChat.api";

function Profile() {
    const myId = localStorage.getItem("user_id");
    const { user, setUser } = useContext(AuthContext);
    const [userProfile, setUserProfile] = useState(null);
    const params = useParams();
    const nav = useNavigate();
    const user_id = params.id;
    const [trigger, setTrigger] = useState(true)

    //Open New Post
    const [openNewPost, setOpenNewPost] = useState(false);

    //Fetch Api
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

    }
    //ENd fetch API

    //Handle Follow & Unfollow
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
                followings: prev.followings.filter(id => id !== user_id),
            }));
        }
    };

    //Chuyển tới trang nhắn tin
    const handleMessage = async () => {
        const res = await findRoomApi(user_id);
        if (res.status === 404) {
            const userIds = [user._id, user_id]
            const createRoomChat = await createRoomChatApi({
                userIds,
                typeRoom: "private"
            });
            if (createRoomChat.status === 201) {
                const newRoom = await createRoomChat.json();
                nav(`/messages/c/${newRoom._id}`);
            };
        } else {
            const room = await res.json();
            nav(`/messages/c/${room._id}`);
        }
    }


    useEffect(() => {
        fetchApi();
    }, [user_id, trigger]);

    if (!userProfile) return <Loading />;
    return (
        <>
            <div className="pt-14 flex justify-center flex-col items-center">
                <div className="flex items-center gap-10">
                    <div className="relative w-36 h-36 rounded-full p-[3px] bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 to-purple-500">
                        <img
                            className="w-full h-full rounded-full object-cover border-4 border-white"
                            src={userProfile.avatar || "https://via.placeholder.com/150"}
                            alt="avatar"
                        />
                    </div>

                    <div>
                        <div className="text-2xl font-semibold py-2">{userProfile.fullname}</div>
                        <i className="text-gray-600 py-2">{userProfile.email}</i>
                        <div className="flex gap-4 py-2">
                            <div><b>{userProfile.followers.length}</b> followers</div>
                            <span><b>{userProfile.followings.length}</b> followings</span>
                        </div>
                        <div className="font-medium">{userProfile.description ? userProfile.description : "No bio yet"}</div>
                    </div>
                </div>
                {
                    userProfile._id === myId ? (
                        <>
                            <div className="flex justify-between gap-3 pt-3">
                                <button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold" onClick={() => nav("/edit-profile")}>Chỉnh sửa trang cá nhân</button>
                                <button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold" onClick={() => { setOpenNewPost(true) }}>Đăng bài mới</button>
                            </div>
                        </>) : (
                        <>
                            <div className="flex justify-between gap-3 pt-3">
                                {
                                    userProfile.followers.includes(user._id) ?
                                        (<><button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold" onClick={() => {
                                            handleUnFollow();
                                        }}>Đang theo dõi</button></>)
                                        : (<><button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold" onClick={() => { handleFollow() }}>Theo dõi</button></>)
                                }
                                <button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold" onClick={handleMessage}>Nhắn tin</button>
                            </div>
                        </>)
                }
            </div>
            <div className="p-10">
                <AllPostProfile user_id={user_id} />
            </div>
            {
                <AnimatePresence>
                    {openNewPost ? (
                        <CreatPost
                            onClose={() => setOpenNewPost(false)}
                            user={user}
                            trigger={trigger}
                            setTrigger={setTrigger}
                        />
                    ) : (<></>)}
                </AnimatePresence>
            }
        </>
    )
}
export default Profile;