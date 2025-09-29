import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Router/Home'
import Login from './Router/Login'
import Cart from './Router/Cart'
import Dress from './Router/Dress'
import "./index.css"
let router=createBrowserRouter([{
  path:"/",
  element:<Home></Home>,
  children:[
    {
      path:"/login",
      element:<Login></Login>
    },
    {
      path:"/cart",
      element:<Cart></Cart>,
      children:[
        {
          path:"/cart/dress",
          element:<Dress></Dress>
        }
      ]
    }
  ]
}]
)


const App = () => {
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App