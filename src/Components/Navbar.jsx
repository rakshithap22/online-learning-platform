import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
const Navbar = () => {
  let user = JSON.parse(localStorage.getItem('userDetails')) || {}
  console.log(user[0])
  let isLoggedIn = localStorage.getItem("isLoggedIn") === "true"
  let navigate = useNavigate()

  let handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.clear()
    navigate('/')
  }
  return (
    <>
      <div className="navbarcontainer">
        <div className="logo">
          <h1>Logo</h1>
        </div>
        <div className="menu">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/trainers">Trainers</Link></li>
            <li><Link to="/contactus">Contact Us</Link></li>
            {
              !isLoggedIn ? (
                <>
                  <li><Link to="/login">Login</Link></li>
                  <li><Link to="/register">Register</Link></li>
                </>
              ) :
                (
                  <>
                    <img src={user[0].image} height={50} width={50} style={{ borderRadius: "50%" }} alt="user" className='userimage' />
                    <li onClick={handleLogout}><Link>Logout</Link></li>
                  </>
                )
              }
          </ul>
        </div>
      </div>
    </>
  )
}

export default Navbar
