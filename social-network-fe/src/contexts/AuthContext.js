import { createContext, useEffect, useState } from "react";
import { getInfoUser } from "../api/auth.api";
import Loading from "../components/Loading";


const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("access_token");
    const fetchApi = async () => {
        const res = await getInfoUser(token);
        if(res.status === 200){
            const data = await res.json();
            setUser(data);
            setLoading(false)
        } else{
            localStorage.removeItem("access_token");
            localStorage.removeItem("user_id");
            setUser(null);
            setLoading(false);
        }
    }
    useEffect(() => {
        if (token) {
            fetchApi();
        } else {
            setLoading(false)
        }
    }, [])
    if (user) {
        localStorage.setItem("user_id", user._id);
    }

    if (loading) return <Loading />
    return (
        <>
            <AuthContext.Provider value={{ user, setUser, loading }}>
                {children}
            </AuthContext.Provider>
        </>
    )
}
export default AuthContext;