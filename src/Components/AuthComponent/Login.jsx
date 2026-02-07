import React, { useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom';

const Login = () => {
  let [username, setusername] = useState("");
  let [password, setpassword] = useState("")
  let navigate = useNavigate()

  let handleusernameChange = (e) => {
    setusername(e.target.value)
  }
  let handlepasswordChange = (e) => {
    setpassword(e.target.value)
  }
  let handleSubmit = (e) => {
    e.preventDefault()
    console.log("Submitted")
    axios.get(`http://localhost:3000/register?username=${username}&&password=${password}`)
      .then((res) => {
        console.log(res.data)
        if (res.data.length > 0) {
          toast.success("Login Successfull")
          localStorage.setItem("userDetails", JSON.stringify(res.data))
          localStorage.setItem("isLoggedIn", "true")
          localStorage.setItem("token",res.data)
          setusername("")
          setpassword("")
          setTimeout(() => {
            navigate('/')
          }, 2000)
        } else {
          toast.error("Invalid Credentials")
        }
      })
  }
  return (
    <>
      <div className="loginform">
        <form onSubmit={handleSubmit}>
          <ToastContainer />
          <h1>Login</h1>
          <input type="text" id='username' name='username' placeholder='UserName' onChange={handleusernameChange} />
          <input type="password" id='password' name='password' placeholder='Password' onChange={handlepasswordChange} />
          <div className="button">
            <button className='btn'>Submit</button>
            <button className='btn'>Reset</button>
          </div>
        </form>
      </div>
    </>
  )
}

export default Login