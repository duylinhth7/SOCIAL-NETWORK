import { createContext, useContext, useEffect, useState } from "react";
import { getInfoUser } from "../api/auth.api";
import AuthContext from "./AuthContext";
import { getNotificationsApi } from "../api/notification";


export const NotificationContext = createContext();
export const NotificationProvider = ({ children }) => {
    const {user} = useContext(AuthContext)
    const [notification, setNotification] = useState([]);
    const fetchApi = async () => {
        try {
            const response = await getNotificationsApi();
            //Cần fix lại
            if(response.statusCode !== 401){
                setNotification(response)
            }
        } catch (error) {
            return error;
        }
    };
    useEffect(() => {
        if(user) fetchApi()
    }, [user]);

    return (
        <NotificationContext.Provider value={{ notification, setNotification }}>
            {children}
        </NotificationContext.Provider>
    )
}
export default NotificationProvider;