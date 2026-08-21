import { Link } from "react-router-dom";

function PostCard({ post }) {

    return (
        <div className="post-card">

            <Link to={`/post/${post._id}`}>
                <h3>{post.title}</h3>
            </Link>

            <p className="post-content">{post.content}</p>

            <p className="post-author">
                Posted by:{" "}
                {post.author?.name || "Unknown"}
            </p>

            <p>
                ❤️ {post.likes?.length || 0}
            </p>


        </div>
    );
}

export default PostCard;