const token = localStorage.getItem("access_token");
const api = `${process.env.REACT_APP_BACKEND_URL}/chat`;

export const getMessagesApi = async (roomId) => {
    try {
        const response = await fetch(api + `/${roomId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            }
        });
        return await response.json();
    } catch (error) {
        return error;
    }
}
