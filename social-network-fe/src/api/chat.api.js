const token = localStorage.getItem("access_token");
const api = "http://localhost:3000/chat"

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

export const deleteMessageApi = async (id) => {
    try {
        const response = await fetch(api + `/message/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });
        return await response.json();
    } catch (error) {
        return error;
    }
}