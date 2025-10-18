import { useContext } from "react";
import AuthContext from "../contexts/AuthContext";
import Loading from "../components/Loading";

function Profile() {
    const { user } = useContext(AuthContext);
    if (!user) return Loading;
    return (
        <>
            <div className="pt-14 flex justify-center">
                <div className="flex items-center gap-10">
                    <img className="max-w-36 max-h-36 rounded-full" src={user.avatar || ""} />
                    <div>
                        <div className="text-2xl font-semibold py-2">{user.fullname}</div>
                        <i className="text-gray-600 py-2">{user.email}</i>
                        <div className="flex gap-4 py-2">
                            <div><b>{user.followers.length}</b> followers</div>
                            <span><b>{user.followings.length}</b> followings</span>
                        </div>
                        <div className="font-medium">{user.description}</div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Profile;