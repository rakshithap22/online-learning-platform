import React, { useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
const CreateCourse = () => {
  let navigation = useNavigate();
  let [courseData, setCourseData] = useState({
    courses: "",
    courseduration: "",
    trainer: "",
    date:""
  })
  let handleChange = (e) => {
    let { name, value } = e.target;
    setCourseData({ ...courseData, [name]: value })
  }
  let handleSubmit = (e) => {
    e.preventDefault()
    console.log("Submitted")
    axios.post("http://localhost:3000/course", courseData)
      .then((res) => {
        console.log(res.data)
        toast.success("Course Created Successfully")
        setTimeout(() => {
          navigation("/courses")
        }, 2000);
      })
  }
  return (
    <>
      <div className="container">
        <div className="courseform">
          <form onSubmit={handleSubmit}>
            <ToastContainer />
            <select name="courses" id="courses" onChange={handleChange}>
              <option value="">Select Course</option>
              <option value="Java Full Stack">Java Full Stack</option>
              <option value="Python Full Stack">Python Full Stack</option>
              <option value="MERN Full Stack">MERN Full Stack</option>
              <option value="MEAN Full Stack">MEAN Full Stack</option>
              <option value="Web Development">Web Development</option>
              <option value="Software Testing">Software Testing</option>
            </select>
            <input type="text" id='courseduration' name='courseduration' placeholder='Course Duration' onChange={handleChange} />
            <input type="text" id='trainer' name='trainer' placeholder='Trainer Name' onChange={handleChange} />
            <input type="date" id='date' name='date' placeholder='Start Date' onChange={handleChange}/>
            <div className="button">
              <button className='btn'>Submit</button>
              <button className='btn'>Reset</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default CreateCourse