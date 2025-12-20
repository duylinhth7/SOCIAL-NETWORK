import { useContext, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext";
import { getFollowingsApi } from "../api/users.api";
import { useNavigate } from "react-router-dom";
import { EyeFilled } from "@ant-design/icons";

function RightSidebar() {
    const nav = useNavigate();
    const { user } = useContext(AuthContext);
    const [followings, setFollowings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        const fetchApi = async () => {
            try {
                const res = await getFollowingsApi();
                setFollowings(res || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchApi();
    }, [user]);

    if (!user) return null;

    return (
        <aside className="pt-7 pr-10">
            {/* USER INFO */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between hover:bg-gray-100 p-2 rounded-lg transition">
                    <div className="flex items-center gap-3">
                        <img
                            className="w-10 h-10 rounded-full object-cover"
                            src={user.avatar || "/avatar-default.png"}
                        />
                        <h3 className="font-bold text-sm">{user.fullname}</h3>
                    </div>
                    <button
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => nav(`/profile/${user._id}`)}
                    >
                        <EyeFilled />
                    </button>
                </div>
            </div>

            {/* FOLLOWING HEADER */}
            <div className="mt-6 flex justify-between items-center">
                <span className="text-sm text-gray-500 font-semibold italic">
                    Người bạn đang theo dõi
                </span>
                <button className="text-sm text-blue-500 hover:underline">
                    Xem tất cả
                </button>
            </div>

            {/* FOLLOWING LIST */}
            <div className="mt-3 space-y-2">
                {loading && (
                    <p className="text-sm text-gray-400 italic">
                        Đang tải danh sách...
                    </p>
                )}

                {!loading && followings.length === 0 && (
                    <p className="text-sm text-gray-400 italic">
                        Chưa theo dõi ai
                    </p>
                )}

                {followings.map(item => (
                    <div
                        key={item._id}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        <div className="flex items-center gap-3">
                            <img
                                className="w-10 h-10 rounded-full object-cover"
                                src={item.avatar || "/avatar-default.png"}
                            />
                            <h3 className="font-semibold text-sm">
                                {item.fullname}
                            </h3>
                        </div>
                        <button
                            className="text-blue-500 hover:text-blue-700"
                            onClick={() => nav(`/profile/${item._id}`)}
                        >
                            <EyeFilled />
                        </button>
                    </div>
                ))}
            </div>
        </aside>
    );
}

export default RightSidebar;
