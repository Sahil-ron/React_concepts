// import React from 'react'
// import { Link, Outlet } from 'react-router-dom'

// const Home = () => {
//   return (
//     <div>
//         <nav>
//             <Link className='nav-content' to="/">Home Page</Link>
//             <Link className='nav-content' to="/login">Login Page</Link>
//             <Link className='nav-content' to="/cart">Cart Page</Link>
            
//         </nav>
        
//         <div>
//             <Outlet></Outlet>
//         </div>
                
            
//     </div>
//   )
// }

// export default Home


import React from 'react'
import { Link,  Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div>
        <div>
            <ul>
                <li>
                    <Link to="/">HOME PAGE</Link>
                </li>
                <li>
                    <Link to="/login">LOGIN PAGE</Link>
                </li>
               <li>
                <Link to="/data">DATA PAGE</Link>
               </li>
            </ul>
        </div>
<div>
    <Outlet></Outlet>
</div>
    </div>
  )
}

export default Home