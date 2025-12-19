const token = localStorage.getItem("access_token");
const api = `${process.env.REACT_APP_BACKEND_URL}/room-chat`;

export const getListRoomChatApi = async () => {
    try {
        const response = await fetch(api, {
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

export const findRoomApi = async (idUser) => {
    try {
        const response = await fetch(api + `/findRoom/${idUser}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    } catch (error) {
        return error
    }
}

export  const createRoomChatApi = async (data) => {
    try {
        const res = await fetch(api + `/create`, {
            method: "POST",
            headers: {
                "Content-Type": "Application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        return res;
    } catch (error) {
        return error
    }
}

export const deleleRoomChat = async (id) => {
    try {
        const res = await fetch(api + `/delete/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res;
    } catch (error) {
        return error;
    }
}