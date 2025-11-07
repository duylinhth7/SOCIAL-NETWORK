import { Outlet } from "react-router-dom";
import NavigationSidebar from "../components/NavigationSidebar";
import RightSidebar from "../components/RightSidebar";
import { useContext } from "react";
import AuthContext from "../contexts/AuthContext";

function LayoutDefault() {
    const { user } = useContext(AuthContext)
    return (
        <>
            <div className=" relative grid grid-cols-[1fr,4fr,1fr] gap-4">
                <div><NavigationSidebar /></div>
                <div>
                    <Outlet />
                </div>
                {/* {user ? (<>
                    <div>
                        <RightSidebar />
                    </div>
                </>) : (<></>)} */}
            </div>
        </>
    )
};

export default LayoutDefault;