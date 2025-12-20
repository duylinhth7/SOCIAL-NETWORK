const api = `${process.env.REACT_APP_BACKEND_URL}/user`;

export const getFollowingsApi = async () => {
    const token = localStorage.getItem("access_token");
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

//Profile Api
export const getProfileApi = async (id) => {
    const token = localStorage.getItem("access_token");
    try {
        const response = await fetch(api + `/profile/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    } catch (error) {
        return error
    }
}

//Update Profile
export const updateProfileApi = async (data) => {
    const token = localStorage.getItem("access_token");
    try {
        let formData = new FormData();
        formData.append("fullname", data.fullname);
        formData.append("description", data.description);
        if(data.avatar) formData.append("avatar", data.avatar);
        const response = await fetch(api + "/update", {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        });
        return response;
    } catch (error) {
        console.log(error);
        
        return error;
    }
}

//Follow
export const followApi = async (user_id) => {
    const token = localStorage.getItem("access_token");
    try {
        const response = await fetch(api + `/follow/${user_id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });
        return response
    } catch (error) {
        return error;
    }
}

//UnFollow
export const unFollowApi = async (user_id) => {
    const token = localStorage.getItem("access_token");
    try {
        const response = await fetch(api + `/unFollow/${user_id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });
        return response
    } catch (error) {
        return error;
    }
}

//Find User Api
export const findUserApi = async (keyword) => {
    const token = localStorage.getItem("access_token");
    try {
        const response = await fetch(api + `/search?keyword=${keyword}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return await response.json();
    } catch (error) {
        return error;
    }
}

//Get ALL user (limit)
export const getAllUser = async () => {
    const token = localStorage.getItem("access_token");
    const res = await fetch(api + "/all", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return await res.json();
}