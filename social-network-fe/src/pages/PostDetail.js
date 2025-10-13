import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCommentApi, getDetailPost } from "../api/posts.api";
import PostImages from "../components/PostImages";

function PostDetail() {
    //Post
    const params = useParams();
    const post_id = params.id;
    const [post, setPost] = useState(null);

    //Comment
    const limit_comment = 5
    const [pageComment, setPageComment] = useState(1);
    const [comments, setComments] = useState([])

    //Api
    const fetchApi = async () => {
        const data = await getDetailPost(post_id);
        if (data) setPost(data);
    };
    const fetchApiComment = async () => {
        const data = await getCommentApi(post_id, post, limit_comment);
        if (data) setComments(data);
    };
    //

    useEffect(() => {
        fetchApi();
        fetchApiComment();
    }, [pageComment, post_id]);
    console.log(post);
    console.log(comments);


    return (
        <>
            {
                post ? (<>
                    <div className="px-20 py-10">
                        <div className="flex gap-5 items-center">
                            <img className="max-w-8 max-h-8 rounded-full" src={post.user_id.avatar ? post.user_id.avatar : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMVQpDf6qoyLWWg1NQWiAQRAaBxTXS8YXzyg&s"} />
                            <h3 className="font-semibold">{post.user_id.fullname}</h3>
                            <div className="text-sm">  {new Date(post.createdAt).toLocaleDateString("vi-VN", {
                                timeZone: "Asia/Ho_Chi_Minh",
                            })}</div>
                        </div>
                        <div className="px-5 py-7">
                            {post.content}
                        </div>
                        <div >
                            {
                                post.images.length > 0 ?
                                    (<>
                                        <PostImages images={post.images} />
                                    </>)
                                    :
                                    (<></>)
                            }
                        </div>
                    </div>
                </>) : (<></>)
            }
        </>
    )
};
export default PostDetail;