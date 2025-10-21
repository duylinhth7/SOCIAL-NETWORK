import { Outlet } from "react-router-dom";
import NavigationSidebar from "../components/NavigationSidebar";
import RightSidebar from "../components/RightSidebar";

function LayoutDefault() {
    return (
        <>
           <div className=" relative grid grid-cols-[1fr,4fr,1fr] gap-4">
            <div><NavigationSidebar /></div>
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