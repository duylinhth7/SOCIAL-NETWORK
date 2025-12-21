import { Outlet, useLocation } from "react-router-dom";
import NavigationSidebar from "../components/NavigationSidebar";
import RightSidebar from "../components/RightSidebar";

function LayoutDefault() {
    const { pathname } = useLocation();
    const isHome = pathname === "/";

    return (
        <div
            className={`
                w-full min-h-screen
                grid gap-4
                grid-cols-1
                md:grid-cols-[80px_1fr]
                ${isHome ? "lg:grid-cols-[250px_1fr_300px]" : "lg:grid-cols-[250px_1fr]"}
            `}
        >
            {/* LEFT SIDEBAR */}
            <div><NavigationSidebar /></div>

            {/* CONTENT */}
            <main className="px-2 md:px-4">
                <Outlet />
            </main>

            {/* RIGHT SIDEBAR (Home only) */}
            {isHome && (
                <aside className="hidden lg:block">
                    <RightSidebar />
                </aside>
            )}
        </div>
    );
}

export default LayoutDefault;
