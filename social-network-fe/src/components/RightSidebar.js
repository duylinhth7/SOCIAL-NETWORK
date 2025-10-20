import { useContext, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import { getFollowingsApi } from "../api/users.api";
import { useNavigate } from "react-router-dom";
import { EyeFilled } from "@ant-design/icons";

function RightSidebar() {
    const nav = useNavigate();
    const [followings, setFollowings] = useState([]);
    const { user } = useContext(AuthContext);
    const fetchApi = async () => {
        const res = await getFollowingsApi();
        setFollowings(res);
    };
    useEffect(() => {
        fetchApi()
    }, [user])
    return (
        <>
            {
                user ? (
                    <>
                        <div className="pt-7 pr-10  ">
                            <div className="my-3 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <img className="max-w-10 max-h-10 object-cover rounded-full" src={user.avatar ? user.avatar : ""} />
                                    <h3 className="font-bold">{user.fullname}</h3>
                                </div>
                                <button className="text-blue-500" onClick={() => {nav(`/profile/${user._id}`)}}><EyeFilled /></button>
                            </div>
                            <div className="flex justify-between">
                                <div className="py-5 text-gray-500 font-bold text-sm italic">Danh sách người theo dõi</div>
                                <button className="text-sm text-blue-500">Xem tất cả</button>
                            </div>
                            {
                                followings.length > 0 ? (
                                    <>
                                        {
                                            followings.map((item, index) => (
                                                <div className="my-5 flex items-center gap-3 justify-between" key={index}>
                                                    <div className="flex items-center gap-3">
                                                        <img className="max-w-10 max-h-10 object-cover rounded-full" src={item.avatar ? item.avatar : ""} />
                                                        <h3 className="font-bold">{item.fullname}</h3>
                                                    </div>
                                                    <button className="text-blue-500" onClick={() => {nav(`/profile/${item._id}`)}}><EyeFilled /></button>
                                                </div>
                                            ))
                                        }
                                    </>)
                                    : (<></>)
                            }
                        </div>
                    </>) : (<></>)
            }
        </>
    )
}
export default RightSidebar;