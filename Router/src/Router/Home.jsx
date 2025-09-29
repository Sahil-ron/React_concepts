import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div>
        <nav>
            <Link className='nav-content' to="/">Home Page</Link>
            <Link className='nav-content' to="/login">Login Page</Link>
            <Link className='nav-content' to="/cart">Cart Page</Link>
            
        </nav>
        
        <div>
            <Outlet></Outlet>
        </div>
                
            
    </div>
  )
}

export default Home