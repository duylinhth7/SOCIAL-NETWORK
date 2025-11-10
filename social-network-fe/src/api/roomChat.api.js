const token = localStorage.getItem("access_token");
const api = "http://localhost:3000/room-chat"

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

export  const createRoomChatApi = async (userIds, typeRoom) => {
    try {
        const res = await fetch(api + `/create`, {
            method: "POST",
            headers: {
                "Content-Type": "Application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({userIds, typeRoom})
        });
        return res;
    } catch (error) {
        return error
    }
}