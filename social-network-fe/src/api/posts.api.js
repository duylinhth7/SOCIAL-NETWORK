const api = `${process.env.REACT_APP_BACKEND_URL}/posts`;

//Create Post
export const createPostApi = async (postData) => {
const token = localStorage.getItem("access_token");

    try {
        const formData = new FormData();
        formData.append("content", postData.content);
        formData.append("visibility", postData.visibility);
        // gửi tất cả file
        postData.images.forEach(file => {
            formData.append("images", file.file);
        });

        const response = await fetch(api + `/create`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        });
        const data = await response.json();
        return data;
    } catch (error) {

    }
}

//get post
export const getPostsApi = async (page, limit, type) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/feed?page=${page}&limit=${limit}&type=${type}`, {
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

//Get post in Profile
export const getPostInProfileApi = async (user_id, limit, page) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/profile/${user_id}?limit=${limit}&page=${page}`, {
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

// Get detail Post
export const getDetailPost = async (id) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        })
        return await response.json()

    } catch (error) {
        return error;
    }
}

//Get Comment in Post
// localhost:3000/posts/comment/68eb49fafb0c187975a8721f?page=1&limit=3
export const getCommentApi = async (id, page, limit) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/comment/${id}?page=${page}&limit=${limit}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });
        return await response.json();
    } catch (error) {
        return error
    }
}

//Post comment
export const postCommentApi = async (id, content) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/comment/${id}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ content })
        });
        return response;
    } catch (error) {

    }
}

//Like Post
export const likePostApi = async (id,) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/like/${id}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    } catch (error) {
        return error;
    }
}


//UnLike Post
export const unLikePostApi = async (id) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/unlike/${id}`, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    } catch (error) {
        return error;
    }
}

//Delete comment
export const deleteCommentApi = async (id) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/comment/delete/${id}`, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
        return response;
    } catch (error) {
        return error;
    }
}

//Delete Post
export const deletePostApi = async (id) => {
const token = localStorage.getItem("access_token");

    try {
        const response = await fetch(api + `/delete/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });
        return await response.json();
    } catch (error) {
        return error
    }
}