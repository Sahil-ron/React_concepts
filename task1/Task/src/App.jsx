// import React, { Component } from "react";
// import './App.css';

// export default class App extends Component{
//     constructor(){
//         super();
//         this.state={
//              image:  <img src="https://toppng.com/uploads/preview/light-bulb-on-off-png-115539402943y50vxr5yi.png" alt="bulb" height={300} width={300}/>

//         };
//     }
//     currState=()=>{
//         this.setState({
//             image : <img src="https://i.pinimg.com/736x/a6/b1/36/a6b136257a9aa46d5e07e47a27f64122.jpg" alt="bulb" height={300} width={300}/>
//         })
//     }

//     changeState = ()=>{
//         this.setState({
//             image : <img src="https://toppng.com/uploads/preview/light-bulb-on-off-png-115539402943y50vxr5yi.png" alt="bulb" height={300} width={300}/>
//         })
//     }

//     render(){
//         const bulb = this.state.image;
//         let backgroundColor='azure'

//         return(
//             <div style={{ backgroundColor, minHeight: '100vh', padding: '50px' }}>
//                 <center>
//                 <h1>{this.state.image}</h1>
//                 <div id="but">
//                 <button onClick={this.currState}>ON</button>

//                 <button onClick={this.changeState}>OFF</button>
//                 </div>
//                 </center>
//             </div>
//         )
//     }
// }


// import React, { Component } from 'react'
// import VIDEO from "./Video/Monica -Hindi Song _ Coolie The Powerhouse _ Rajinikanth_ Sun Pictures_ Lokesh_ Anirudh_ Pooja Hegde.mp4"
// import "./App.css"

// export default class App extends Component {
//   constructor(){
//     super()
//     this.state={
//       play:true
//     }
//   }

//   handlePlay=()=>{

//     this.vid=document.getElementById("vid")

//     this.setState({play:!this.state.play})

//     if(this.state.play == true){

//       this.vid.play()

//     }else{

//       this.vid.pause()
//     }
//   }
//   render() {
//     return (
//       <div>
//         <video id='vid' src={VIDEO}></video>
//         <button onClick={this.handlePlay} id='btn'>{this.state.play ?  "PLAY" : "PAUSE"}</button>
//       </div>
//     )
//   }
// }




