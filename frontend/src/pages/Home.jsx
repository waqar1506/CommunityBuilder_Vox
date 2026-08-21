import { useEffect, useState } from "react";

import PostCard from "../components/Postcard";
function Home() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchPosts = async () => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/posts"
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to fetch posts");
                return;
            }

            setPosts(data);

        } catch (error) {
            setError("Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    if (loading) {
        return <h2>Loading posts...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div className="container">

            <h1>Voxspace</h1>

            <h2>Discussion Feed</h2>

            {posts.length === 0 ? (
                <p>No posts yet.</p>
            ) : (
                posts.map((post)=>(
                    <PostCard key={post._id}
                        post={post}/>
                ))
            )}

        </div>
    );
}

export default Home;