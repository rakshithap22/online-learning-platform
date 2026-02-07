import React, { useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
const Register = () => {
  let navigation = useNavigate();
  let [userData, setUserData] = useState({
    username: "",
    phonenumber: "",
    email: "",
    age: "",
    password: "",
    image: ""
  })
  let handleChange = (e) => {
    let { name, value } = e.target;
    setUserData({ ...userData, [name]: value })
  }
  let handleSubmit = (e) => {
    e.preventDefault()
    console.log("Submitted")
    axios.post("http://localhost:3000/register", userData)
      .then((res) => {
        console.log(res.data)
        toast.success("User Registered Successfully")
        setTimeout(() => {
          navigation("/login")
        }, 2000);
      })
  }
  return (
    <>
      <div className="registerform">
        <form>
          <ToastContainer />
          <h1>Sign Up</h1>
          <input type="text" id='username' name='username' placeholder='UserName' onChange={handleChange} />
          <input type="tel" id='phonenumber' name='phonenumber' placeholder='Phone Number' onChange={handleChange} />
          <input type="email" id='email' name='email' placeholder='Email' onChange={handleChange} />
          <input type="number" id='age' name='age' placeholder='Age' min={20} onChange={handleChange} />
          <input type="password" id='password' name='password' placeholder='Password' onChange={handleChange} />
          <input type="url" id='image' placeholder='Image URl : ' name='image' onChange={handleChange} />
          <div className="button">
            <button onClick={handleSubmit} className='btn'>Submit</button>
            <button className='btn'>Reset</button>
          </div>
        </form>
      </div>
    </>
  )
}

export default Register