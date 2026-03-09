import {useState} from "react";
import axios from "axios";
import "./App.css"
function App(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [message,setMessage]=useSate("");
  const API = "http://localhost:5000/api/auth";
  const registerUser = async()=>{
    try{
      const res = await axios.post(
        `${API}/register`,
        {
          email:email,
          password:password
        }
      )
      setMessage("User Registered")
    }
    catch(err){
      setMessage("Registration failed");
    }
  };
  const loginUser = async()=>{
    try{
      const res = await axios.post(
        `${API}/login`,
        {
          email:email,
          password:password
        }
      );
      localStorage.setItem("token",res.data.token);
    }
    catch(err){
      setMessage("Login failed");
    }
  };
  return(
    <div classname = "container">
      <h1>JWT Authentication</h1>
      <input type = "email" placeholder="Enter email"
      onChange={(e)=>setEmail(e.target.value)}/>
      <input type = "password" placeholder="Enter Password"
      onChange={(e)=>setPassword(e.target.value)}/>
      <div classname = "buttons">
        <button onCLick = {registerUser}>Register</button>
        <button onCLick = {loginUser}>Login</button>
      </div><p>{message}</p>
    
    </div>
  )
}