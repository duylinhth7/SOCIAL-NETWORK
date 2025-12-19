const api = `${process.env.REACT_APP_BACKEND_URL}/notification`;
const token = localStorage.getItem("access_token");

//get post
export const getNotificationsApi = async () => {
    try {
        const response = await fetch(api, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            }
        });
        return response;
    } catch (error) {
        return error;
    }
}

//Delete notification
export const deleteNotificationApi = async (id) => {
    try {
        const response = await fetch(api + `/delete/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            }
        });
        return response
    } catch (error) {
        return error;
    }
}