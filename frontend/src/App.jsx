import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register"
import Login from "./pages/login"
import Home from "./pages/Home"
import CreatePost from "./pages/CreatePost"
import Navbar from "./components/Navbar"
import ProtectedRoute from "./components/ProtectedRoute";
import PostDetails from "./pages/PostDetails"
function myapp(){
  return(
    <BrowserRouter>
      <Navbar />
      <Routes>
          <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/create-post" element={<ProtectedRoute><CreatePost/></ProtectedRoute>}/>
        <Route path="/post/:id" element={<PostDetails/>}/>
        
      </Routes>
    </BrowserRouter>
  )
}
export default myapp;