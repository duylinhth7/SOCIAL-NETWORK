const token = localStorage.getItem("access_token");
const api = "http://localhost:3000/user"

export const getFollowingsApi = async () => {
    try {
        const response = await fetch(api + "/followings", {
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