import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'

const ContactUs = () => {
  let navigate = useNavigate()
  let [contactPage, setContactPage] = useState({
    name: "",
    email: "",
    phonenumber: "",
    message: ""
  })
  let handleChange = (e) => {
    let { name, value } = e.target;
    setContactPage({ ...contactPage, [name]: value })
  }
  let handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form Submitted")
    axios.post("http://localhost:3000/contact", contactPage)
      .then((res) => {
        console.log(res.data)
        toast.success("Thank You!")
        setContactPage({
          name: "",
          email: "",
          phonenumber: "",
          message: ""
        })
      })
    setTimeout(() => {
      navigate('/')
    }, 5000)
  }
  return (
    <>
      <div className="contactus">
        <ToastContainer />
        <div className="left-contactus">
          <p> <i class="fa-solid fa-location-dot"></i> #LIG 57,2nd Cross, 2nd main, Sharadadevi Nagar, 570022</p>
          <p><i class="fa-solid fa-envelope"></i> rakshaastkar@gmail.com</p>
          <p><i class="fa-solid fa-phone"></i> +91 7204710645</p>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.33171040476!2d76.61204857482946!3d12.293433987963104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf7acbbfad0a43%3A0xb71e9e3dea8a67be!2sSharadadevi%20Nagar%2C%20Mysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1766055746315!5m2!1sen!2sin" width="400" height="400" style={{ border: 0 }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>

        <div className="right-contactus">
          <form onSubmit={handleSubmit} className='form-contactus'>
            <h1>User Details</h1>
            <input type="text" id='name' placeholder='Enter Name' name='name' onChange={handleChange} required />
            <input type="email" id='email' placeholder='Enter Email' name='email' onChange={handleChange} required />
            <input type="tel" id='phonenumber' placeholder='Enter Phone Number' name='phonenumber' onChange={handleChange} required />
            <textarea name="message" cols={50} rows={5} placeholder='Type your Message' id="message" onChange={handleChange} required></textarea>
            <button className='btn'>Submit</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default ContactUs