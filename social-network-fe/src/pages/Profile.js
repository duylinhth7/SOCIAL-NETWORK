import { useContext, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import Loading from "../components/Loading";
import { useNavigate, useParams } from "react-router-dom"
import { getProfileApi } from "../api/users.api";
import { AnimatePresence } from "framer-motion";
import CreatPost from "../components/CreatPost";
import AllPostProfile from "../components/AllPostProfile";

function Profile() {
    const myId = localStorage.getItem("user_id");
    const { user } = useContext(AuthContext);
    const [userProfile, setUserProfile] = useState(null);
    const params = useParams();
    const nav = useNavigate();
    const user_id = params.id;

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
    useEffect(() => {
        fetchApi();
    }, [user_id]);

    if (!userProfile) return <Loading />;
    return (
        <>
            <div className="pt-14 flex justify-center flex-col items-center">
                <div className="flex items-center gap-10">
                    <img className="max-w-36 max-h-36 rounded-full" src={userProfile.avatar || ""} />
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
                                <button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold" onClick={() => {setOpenNewPost(true)}}>Đăng bài mới</button>
                            </div>
                        </>) : (
                        <>
                            <div className="flex justify-between gap-3 pt-3">
                                {
                                    user.followings.includes(userProfile._id) ?
                                        (<><button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold">Đang theo dõi</button></>)
                                        : (<><button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold">Theo dõi</button></>)
                                }
                                <button className="bg-slate-200 py-1 px-5 rounded-lg font-semibold">Nhắn tin</button>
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
                            user = {user}
                        />
                    ) : (<></>)}
                </AnimatePresence>
            }
        </>
    )
}
export default Profile;