// import React, { useState } from 'react'

// const App = () => {
//   let [dinga,setDinga] = useState("Sahil")

//   let handleChange=()=>{
//     setDinga("RON")
//   }
//   return (
//     <div>
//       <h1>{dinga}</h1>
//       <button onClick={handleChange}>click</button>
//     </div>
//   )
// }

// export default App



// import React, { useState } from 'react'
// import VIDEO from "./video/Monica -Hindi Song _ Coolie The Powerhouse _ Rajinikanth_ Sun Pictures_ Lokesh_ Anirudh_ Pooja Hegde.mp4"

// const App = () => {
//   let [vid,setPlay] = useState(true)

//   let handlePlay=()=>{
//     setPlay(!vid)
//     let max = document.getElementById("max")

//   if (vid==true) {
//     max.play()
//   }else{
//     max.pause()
//   }
//   }


//   return (
//     <div>
//       <video id='max' src={VIDEO}></video>
//       <button  onClick={handlePlay}>play/pause</button>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//   let [count,setCount] =useState(0)

//   let handleIncrement=()=>{
//     setCount(count+1)
//   }

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={handleIncrement}>CLICK</button>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'
import "./App.css"
import IMAGE1 from "./IMAGES/img1.jpg"
import IMAGE2 from "./IMAGES/img2.jpg"
import IMAGE3 from "./IMAGES/img3.jpg"


const App = () => {
  
  let img = [<img src={IMAGE1} alt="" height={300} width={300} />, <img src={IMAGE2} alt="" height={300} width={300} />, <img src={IMAGE3} alt="" height={300} width={300} />]
  let [image, setImage] = useState(img)
  let img1 = [<img src={IMAGE2} alt="" height={300} width={300} />, <img src={IMAGE1} alt="" height={300} width={300} />, <img src={IMAGE3} alt="" height={300} width={300} />]
  let img2 = [<img src={IMAGE1} alt="" height={300} width={300} />, <img src={IMAGE3} alt="" height={300} width={300} />, <img src={IMAGE2} alt="" height={300} width={300} />]

  let handleChangeLeft = () => {
    setImage(img1)
  }
  let handleChangeRight = () => {
    
    setImage(img2)
  
  }
  return (
    <center>
    <div id='main'>
      
        <h1>
          Welcome to my Website
        </h1>
        <div id='imgg'>
          
            {image}

        </div>
        <br />
        <br /> 
        <div id='btnM'>
        <button className='btn' onClick={handleChangeLeft} >Left</button>
        <button className='btn' onClick={handleChangeRight}>Right</button>
        </div>
      
    </div>
    </center>
  )
}

export default App
