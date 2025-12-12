import { Outlet, useLocation } from "react-router-dom";
import NavigationSidebar from "../components/NavigationSidebar";
import RightSidebar from "../components/RightSidebar";

function LayoutDefault() {
    const location = useLocation();
    const isHome = location.pathname === "/";
    
;
    return (
        <div className="w-full min-h-screen 
                        grid 
                        grid-cols-1 
                        md:grid-cols-[80px_1fr] 
                        lg:grid-cols-[250px_1fr_300px] 
                        gap-4">

            {/* LEFT SIDEBAR */}
            <div className="">
                <NavigationSidebar />
            </div>

            {/* CONTENT */}
            <div className="px-2 md:px-4">
                <Outlet />
            </div>

            {/* RIGHT SIDEBAR */}
            <div className={`${isHome ? "block" : "hidden"} `}>
                <RightSidebar />
            </div>

        </div>
    );
}

export default LayoutDefault;
