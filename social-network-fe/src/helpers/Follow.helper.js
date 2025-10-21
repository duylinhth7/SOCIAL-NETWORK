import { followApi, unFollowApi } from "../api/users.api"


//Follow Helper
export const FollowHelper = async (user_id) => {
    try {
        const res = await followApi(user_id);
        if(res.status === 201) return true
    } catch (error) {
        return error
    }
}

//Follow Helper
export const UnFollowHelper = async (user_id) => {
    try {
        const res = await unFollowApi(user_id);
        if(res.status === 201) return true
    } catch (error) {
        return error
    }
}