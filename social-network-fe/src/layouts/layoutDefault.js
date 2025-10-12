import { Outlet } from "react-router-dom";
import NavigationSidebar from "../components/NavigationSidebar";
import RightSidebar from "../components/RightSidebar";

function LayoutDefault() {
    return (
        <>
           <div className=" relative grid grid-cols-[1fr,3fr,1fr]">
            <NavigationSidebar />
            <div>
                <Outlet />
            </div>
            <div>
                <RightSidebar />
            </div>
           </div>
        </>
    )
};

export default LayoutDefault;