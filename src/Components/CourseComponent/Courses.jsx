import React, { useEffect, useState } from 'react'
import SideBar from '../HomeComponents/SideBar'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify'

const Courses = () => {
  let [course, setcourse] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3000/course`)
      .then((res) => {
        console.log(res.data)
        setcourse(res.data)
      })
  }, [])

  let handleDelete = (id) => {
    axios.delete(`http://localhost:3000/course/${id}`)
      .then(() => {
        toast.success("Deleted Successfully")
        setTimeout(() => {
          navigate(0)
        }, 3000)
      })
  }

  let handleEdit=(id)=>{
    navigate(`/editcourse/${id}`);
  }
  return (
    <>
      <div className="coursecontainer">
        <SideBar />
        <ToastContainer />
        <div className="courses">
          {
            course.map((item) => {
              console.log(item)
              return (
                <div className="courselist" key={item.id}>
                  <h1>{item.courses}</h1>
                  <p>{item.courseduration}</p>
                  <p>{item.trainer}</p>
                  <p>{item.date}</p>
                  <div className="coursebutton">
                    <button onClick={() => handleDelete(item.id)} className='btn'>Delete</button>
                    <button onClick={() => handleEdit(item.id)} className='btn'>Edit</button>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </>
  )
}

export default Courses