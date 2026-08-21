import { useState } from "react"
function Register(){
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            const response = await fetch("http://localhost:5000/api/auth/register",{
                method:"POST",
                headers:{
                    "Content-Type" : "application/json"
                },
                body:JSON.stringify({
                    name,email,password
                })
            })
            const data = await response.json();
            console.log(data)
        }catch(err){
            console.log("Registration Error:",err);
        }
    }
    return(
        <div>
            <h1>Create Account</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" value={name}
                onChange={(e)=>setName(e.target.value)}/>
                <br/>
                <input type="email" placeholder="Email" value={email}
                onChange={(e)=>setEmail(e.target.value)}/>
                <br/>
                <input type="password" placeholder="Password" value={password}
                onChange={(e)=>setPassword(e.target.value)}/>
                <br/>
                <button type="Submit">Register</button>
            </form>
        </div>
    )
}
export default Register;