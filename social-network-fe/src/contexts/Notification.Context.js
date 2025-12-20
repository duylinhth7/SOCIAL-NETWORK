import { createContext, useContext, useEffect, useState } from "react";
import { getInfoUser } from "../api/auth.api";
import AuthContext from "./AuthContext";
import { getNotificationsApi } from "../api/notification";
import socket from "../socket";


export const NotificationContext = createContext();
export const NotificationProvider = ({ children }) => {
    const { user } = useContext(AuthContext)
    const [notification, setNotification] = useState([]);
    const user_id = localStorage.getItem("user_id")
    

    //Nhận tín hiệu từ server
    useEffect(() => {
        socket.on("SERVER_SEND_NOTIFICATION", (data) => {
            setNotification((prev) =>
                [data, ...prev]
            )
        });
        return () => {
            socket.off("SERVER_SEND_NOTIFICATION"); // cleanup listener
        };
    }, [])
    //End Nhận tín hiệu


    const fetchApi = async () => {
        try {
            const response = await getNotificationsApi();
            if(response.status === 200){
                const data = await response.json();
                setNotification(data.filter(item => item.user_send_id !== user_id));
            }
        } catch (error) {
            return error;
        }
    };
    
    useEffect(() => {
        if (user) fetchApi()
    }, [user]);

    return (
        <NotificationContext.Provider value={{ notification, setNotification }}>
            {children}
        </NotificationContext.Provider>
    )
}
export default NotificationProvider;