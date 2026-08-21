import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreatePost(){
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();

        const token = localStorage.getItem("token");

        if(!token){
            setMessage("Please Login First")
            return;
        }

        try{
            const response = await fetch(
                "http://localhost:5000/api/posts",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                        "Authorization":`Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title,content
                    })
                }
            )
            const data = await response.json();

            if(!response.ok){
                setMessage(data.message || "Failed to create post")
                return;
            }
            setMessage("Post Created Successfully")
            setTitle("");
            setContent("")
            navigate("/")
        }catch(e){
            setMessage("Unable to connect to server")
        }
    }
    return (
        <div className="container">
            <div className="form-container">
            <h1>Create Post</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text"
                    placeholder="Post title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}/>
                <br/>

                <textarea
                    placeholder="What's on your mind?"
                    value={content}
                    onChange={(e)=>setContent(e.target.value)}
                />
                <br/>
                <button type="submit">Create Post</button>
            </form>
            <p>{message}</p>
            </div>
        </div>
    )
}
export default CreatePost;