import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext';
import Shop from './Shop';

export default function Login() {


    const {user,login,logout} = useAuth();
    const{theme,toggleTheme}=useTheme();


    const [name,setName] = useState("");

    //style
    const appStyle = {
        background: theme === "light"?"#fff":"#333",
        color: theme ==="light"?"#333":"#fff",
        minHeight:"100vh",
        padding:"25px"
    };
    if(user){
        return(
            <div style={appStyle}>
                <h2>Hi. {user}!</h2>
                <button onClick={logout}>Log Out</button>
                <button onClick={toggleTheme}>toggleTheme</button>
                <Shop/>
            </div>
        )
    }
  return (
    <div style={appStyle}>
      <input type='text' placeholder='Enter your name ' value={name} onChange={(e)=>setName(e.target.value)}></input>
      <button onClick={()=>login(name)}>login</button>
      <button onClick={toggleTheme}>toggleTheme</button>
    </div>
  )
}