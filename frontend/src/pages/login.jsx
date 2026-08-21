import { useState } from "react"
import { useNavigate } from "react-router-dom"
function Login(){
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    const navigate = useNavigate();
    
    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify({
                        email,password
                    })
                }
            )

            const data = await response.json();
            if(!response.ok){
                setMessage(data.message);
                return;
            }
            localStorage.setItem("token",data.token)

            localStorage.setItem("user",JSON.stringify(data.user))

            setMessage("Login Successful")
            navigate("/")
        }catch(err){
            setMessage("Something went wrong")
        }
    };

    return(
        <div>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                <br/>
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                <br/>
                <button type="Submit">
                    Login
                </button>
            </form>

            <p>{message}</p>
        </div>
    )
}

export default Login;