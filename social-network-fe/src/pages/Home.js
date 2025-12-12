import { useContext } from "react";
import Feed from "../components/Feed";
import AuthContext from "../contexts/AuthContext";
import ListUsers from "../components/ListUsers";

function Home() {
    const { user } = useContext(AuthContext);
    return (
        <>
            <div className="mx-auto px-36 py-5">
                <ListUsers />
                <Feed user={user} />
            </div>
        </>
    )
}
export default Home;