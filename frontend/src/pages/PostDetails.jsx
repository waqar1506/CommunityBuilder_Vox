import { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";

function PostDetails() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    // Fetch single post
    const fetchPost = async () => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/posts/${id}`
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Post not found");
                return;
            }

            setPost(data);

        } catch (error) {
            setError("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };
    // Fetch comments
    const fetchComments = async () => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/comments/post/${id}`
            );

            const data = await response.json();

            if (response.ok) {
                setComments(data);
            }

        } catch (error) {
            console.log("Error fetching comments:", error);
        }
    };

    const handleLike = async() =>{
        const token = localStorage.getItem("token");
        if(!token){
            alert("Please login to like a post")
            return;
        }

        try{
            const response = await fetch(
                `http://localhost:5000/api/posts/${id}/like`,
                {
                    method:"POST",
                    headers:{
                        "Authorization":`Bearer ${token}`
                    }
                }
            )

            const data = await response.json();
            if(!response.ok){
                alert(data.message || "Failed to like post")
                return;
            }

            setPost((previousPost) => ({
                ...previousPost,
                likes: Array(data.likes).fill(null)
            }))
        }catch(e){
            console.log("Error liking post:",e)
        }
    }
    // Add comment
    const addComment = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to comment");
            return;
        }

        if (!commentText.trim()) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/comments/post/${id}`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        content: commentText
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to add comment");
                return;
            }

            // Clear input
            setCommentText("");

            // Fetch updated comments
            fetchComments();

        } catch (error) {
            console.log("Error adding comment:", error);
        }
    };
    
    const deletePost = async () =>{
        const token = localStorage.getItem("token");
        if(!token){
            alert("Please login first");
            return;
        }

        const confirmDelete = window.confirm("Are you sure you want to delete this post?")
        if(!confirmDelete){
            return;
        }

        try{
        const response = await fetch(
            `http://localhost:5000/api/posts/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to delete post");
            return;
        }

        alert("Post deleted successfully");

        // Go back to home page
        navigate("/");
        }catch(e){
        console.log("Error deleting post:", e);

        }
    };

    const deleteComment = async (commentId) => {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first");
        return;
    }

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this comment?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:5000/api/comments/${commentId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to delete comment");
            return;
        }

        setComments((previousComments) =>
            previousComments.filter(
                (comment) => comment._id !== commentId
            )
        );

    } catch (e) {
        console.log("Error deleting comment:", e);
    }
    };
    // Fetch post and comments
    useEffect(() => {
        fetchPost();
        fetchComments();
    }, [id]);

    // Loading
    if (loading) {
        return <h2>Loading...</h2>;
    }

    // Error
    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="post-card">

            {/* POST */}
            <h1>{post.title}</h1>

            <p className="post-content">{post.content}</p>

            <p className="post-author">
                Posted by:{" "}
                {post.author?.name || "Unknown"}
            </p>

            <p onClick={handleLike}>
                ❤️ {post.likes?.length || 0}
            </p>


            <button onClick={deletePost}>Delete</button>
            

            {/* COMMENTS */}

            <h2>Comments</h2>

            {/* Add Comment */}

            <form onSubmit={addComment}>

                <input style={{
                    width: '100%',
                    padding: '12px',    
                    margin: '10px 0',
                    border: '1px solid #ccc',
                    borderRadius: '5px'
                }}
                    type="text"
                    placeholder="Write a comment..."
                    value={commentText}
                    onChange={(e) =>
                        setCommentText(e.target.value)
                    }
                />

                <button type="submit">
                    Comment
                </button>

            </form>

            <br />

            {/* Display Comments */}

            {comments.length === 0 ? (
                <p>No comments yet.</p>
            ) : (
                comments.map((comment) => (
                    <div className="comment" key={comment._id}>

                        <strong>
                            {comment.author?.name || "Unknown"}
                        </strong>

                        <p>
                            {comment.content}
                        </p>
                        <button onClick={() => deleteComment(comment._id)}>
                            Delete
                        </button>
                        <hr />

                    </div>
                ))
            )}

        </div>
    );
}

export default PostDetails;