import { deleteCommentApi, likePostApi, postCommentApi, unLikePostApi } from "../api/posts.api"

//Like
export const LikePostHelper = async (id) => {
    try {
        const res = await likePostApi(id);
    } catch (error) {

    }
}

//UnLike
export const UnLikePostHelper = async (id) => {
    try {
        const res = await unLikePostApi(id)
    } catch (error) {

    }
}


//Comment
export const CommentPostHelper = async (id, content, user) => {
    try {
        const res = await postCommentApi(id, content);
        if (res.status === 201) {
            const data = await res.json();
            const newComment = {
                _id: data._id,
                content: data.content,
                createdAt: data.createdAt,
                likes: data.likes,
                post_id: data.post_id,
                toxic: data.toxic,
                updatedAt: data.updatedAt,
                user_id: user
            };
            return newComment;
        }
    } catch (error) {
        return error
    }
}

//Delete Comment
export const DeleteComment = async (id) => {
    const response = await deleteCommentApi(id);
    if(response.status === 200){
        return true;
    }
}