import React from 'react'
import { Link } from 'react-router-dom'

const SideBar = () => {
  return (
    <>
    <div className="sidebar">
      <button><Link to="/createcourse">Create Course</Link></button>
      <button><Link to="/courses">Courses</Link></button>
    </div>
    </>
  )
}

export default SideBar