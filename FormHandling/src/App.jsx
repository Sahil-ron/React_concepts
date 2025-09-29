// import React, { useState } from 'react'

// const App = () => {

//   let [state,setState]=useState({
//     trainer:"",
//     subject:"",
//     gender:"",
//     branches:""
//   })

//   let handleChange=(e)=>{
//     let{name,value}=e.target
//     setState({...state,[name]:value})
//   }

//   let handleSubmit=(e)=>{
//     e.preventDefault()

//     try {
//       console.log({...state});
      
//     } catch (err) {
//       console.log(err);
      
//     }
//   }
//   return (
//     <div>
//       <form action="" onSubmit={handleSubmit}>
//         <label htmlFor="">Trainer Name :</label>
//         <input type="text" name='trainer'  onChange={handleChange}/>

//         <label htmlFor="">Subject :</label>
//         <input type="text" name='subject' onChange={handleChange}/>

//         <label htmlFor="">Gender :</label>
//         MALE <input type="radio" name="gender" id="" onChange={handleChange}/>
//         FEMALE <input type="radio" name="gender" id="" onChange={handleChange}/>

//         <select name="branches" id="">
//           <option value="">SELECT</option>
//           <option value="BANGLORE">BANGLORE</option>
//           <option value="MYSORE">MYSORE</option>
//           <option value="CHENNAI">CHENNAI</option>
//         </select>

//         <input type="submit" value="SUBMIT" />
//       </form>
//     </div>
//   )
// }

// export default App

// import axios from 'axios'
// import React, { useState } from 'react'

// const App = () => {
//   let [state,setState]=useState({
//     trainer:"",
//     subject:"",
//     gender:"",
//     branches:""
//   })

//   let {trainer,subject,gender,branches}=state


//   let handleChange=(e)=>{

//     let {name,value}=e.target

//     setState({...state,[name]:value})

//   }



  
//   let handleSubmit=async(x)=>{

//     x.preventDefault()



//     let payload={trainer,subject,gender,branches}

//     try{
//       let max=await axios.post("http://localhost:5000/users",payload)
//     }catch(err){
//       console.log(err);
      
//     }

//   }


//   return (
//     <div>
//       <form action="" onSubmit={handleSubmit}>
//         <label htmlFor="">TRAINER NAME:</label>
//         <input type="text" name="trainer"  onChange={handleChange} />

//         <label htmlFor="">SUBJECT:</label>
//         <input type="text" name="subject" onChange={handleChange} />

//         <label htmlFor="">GENDER:</label>
//        MALE <input type="radio" name="gender" value="MALE" id="" onChange={handleChange} />
//        FEMALE <input type="radio" name="gender" value="FEMALE" id="" onChange={handleChange} />

//        <label htmlFor="">branches</label>
//        <select name="branches" id="" onChange={handleChange}>
//         <option value="">SELECT</option>
//         <option value="BANGLORE">BANGLORE</option>
//         <option value="MYSORE">MYSORE</option>
//         <option value="CHENNI">CHENNI</option>
//        </select>

//         <input type="submit" value="SUBMIT" />
//       </form>
//     </div>
//   )
// }

// export default App

import React from 'react'
  import {createBrowserRouter, RouterProvider} from "react-router-dom"
  import Home from './Router/Home'
  import Login from './Router/Login'
import Data from './Router/Data'
import PrintData from './Router/PrinData'


  let router=createBrowserRouter([
    {
      path:"/",
      element:<Home></Home>,
      children:[
        {
          path:"/login",
          element:<Login></Login>
        },
        {
          path:"/data",
          element:<Data></Data>
        },
        {
          path:"/edit/:id",
          element:<PrintData></PrintData>
        }

      ]
    }
  ])
    const App = () => {
    return (
      <div>
       <RouterProvider router={router}></RouterProvider>
      </div>
    )
  }

  export default App