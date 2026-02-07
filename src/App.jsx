import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import Courses from './Components/CourseComponent/Courses'
import Trainer from './Components/TrainerComponent/Trainer'
import ContactUs from './Components/AuthComponent/ContactUs'
import Login from './Components/AuthComponent/Login'
import Register from './Components/AuthComponent/Register'
import './Global.css'
import CreateCourse from './Components/HomeComponents/CreateCourse'
import EditCourse from './Components/HomeComponents/EditCourse'
import ProtectedRouting from './Components/AuthComponent/ProtectedRouting'

const App = () => {
  let router = createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
          path:'/',
          element:<Home/>
        },
        {
          path:'/courses',
          element:<Courses/>
        },
        {
          path:'/trainers',
          element:<Trainer/>
        },
        {
          path:'/contactus',
          element:<ContactUs/>
        },
        {
          path:'/login',
          element:<Login/>
        },
        {
          path:'/register',
          element:<Register/>
        },
        {
          element:<ProtectedRouting/>,
          children:[
            {
          path:'/createcourse',
          element:<CreateCourse/>
        },
        {
          path:'/editcourse/:id',
          element:<EditCourse/>
        }
          ]
        }
      ]
    }
  ])
  return (
    <RouterProvider router={router}/>
  )
}

export default App