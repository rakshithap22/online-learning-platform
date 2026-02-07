import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate, useParams } from 'react-router-dom'

const EditCourse = () => {
  let [editCourse, setEditCourse] = useState({
    courses: "",
    courseduration: "",
    trainer: "",
    date:""
  })
  let {id}  = useParams();
  let handleChange = (e) => {
    let { name, value } = e.target;
    setEditCourse({ ...editCourse, [name]: value })
  }

  useEffect(()=>{
    axios.get(`http://localhost:3000/course/${id}`)
    .then((res)=>{
        console.log(res.data)
        setEditCourse(res.data)
    })
  },[id])

  let navigate = useNavigate()

  let handleSubmit = (e) => {
    e.preventDefault()
    console.log("Submitted")
    axios.put(`http://localhost:3000/course/${id}`, editCourse)
      .then((res) => {
        console.log(res.data)
        toast.success("Course updated Successfully")
        setTimeout(() => {
          navigate("/courses")
        }, 2000);
      })
  }
  return (
    <>
    <div className="container">
        <div className="courseform">
          <form onSubmit={handleSubmit}>
            <ToastContainer />
            <select name="courses" id="courses" onChange={handleChange} value={editCourse.courses}>
              <option value="">Select Course</option>
              <option value="Java Full Stack">Java Full Stack</option>
              <option value="Python Full Stack">Python Full Stack</option>
              <option value="MERN Full Stack">MERN Full Stack</option>
              <option value="MEAN Full Stack">MEAN Full Stack</option>
              <option value="Web Development">Web Development</option>
              <option value="Software Testing">Software Testing</option>
            </select>
            <input type="text" id='courseduration' name='courseduration' value={editCourse.courseduration} onChange={handleChange} />
            <input type="text" id='trainer' name='trainer' value={editCourse.trainer} onChange={handleChange} />
            <input type="date" id='date' name='date' value={editCourse.date} onChange={handleChange}/>
            <div className="button">
              <button className='btn'>Update Course</button>
              <button className='btn'>Reset</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default EditCourse