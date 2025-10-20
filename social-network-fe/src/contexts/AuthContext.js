import { createContext, useEffect, useState } from "react";
import { getInfoUser } from "../api/auth.api";
import Loading from "../components/Loading";


const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const token = localStorage.getItem("access_token");
        if (token) {
            getInfoUser(token)
                .then((data) => setUser(data))
                .catch(() => setUser(null))
                .finally(() => setLoading(false));
        } else {
            setLoading(false)
        }
    }, [])
    if (user) {
        localStorage.setItem("user_id", user._id);
    }

    if(loading) return <Loading />
    return (
        <>
            <AuthContext.Provider value={{ user, setUser, loading }}>
                {children}
            </AuthContext.Provider>
        </>
    )
}
export default AuthContext;