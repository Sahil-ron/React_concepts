// import React, { Component } from "react";
// import Nav from "./NAVBAR/Nav";
// import "./App.css"
// export default class App extends Component{
//     constructor(){
//         super()
//         this.state={
//             subject:"Java Script"
//         }
//         this.state={
//             count:0
//         }
//     }
//     handleChange=()=>{
//         this.setState({subject:"react js"})
//     }
//     handleIncrement=()=>{
//         this.setState({count:this.state.count+1})
//     }
//     render(){
//         return(
//             // 30/07/25
//             // <Nav></Nav>
//             <div>
//                 <h1>{this.state.subject}</h1>
//                 <h1>{this.state.count}</h1>
//                 <button onClick={this.handleChange}>Click</button>
//                 <button onClick={this.handleIncrement}>Increment</button>
//             </div>
//         )
//     }
// }

// import React, { Component } from "react";


// export default class App extends Component{
//     constructor(){
//         super()

//         this.state={
//             subject:"javascript",
            
//         }
//         this.state={
//             count:0
//         }
//     }

//     handleChange=()=>{
//         this.setState({subject:"react JS"})
//     }

//     handleIncrement=()=>{
//         this.setState({count:this.state.count+1})
//     }
//     handleDecrement=()=>{
//         this.setState({count:this.state.count-1})
//     }
//     render(){
//         return(
//             <div>
//                 <h1>{this.state.subject}</h1>
//                 <button onClick={this.handleChange}>Click</button>
//                 <h1>{this.state.count}</h1>
//                 <button onClick={this.handleIncrement}>Increment</button>
//                 <button onClick={this.handleDecrement}>decrement</button>
//             </div>
//         )
//     }
// }


// import React, { Component } from "react";
// export default class App extends Component{
//     constructor(){
//         super()

//         this.state={
//             subject:"javascript",
            
//         }
//         this.state={
//             count:0
//         }
//     }

//     handleChange=()=>{
//         this.setState({subject:"react JS"})
//     }

//     handleIncrement=()=>{
//         this.setState({count:this.state.count+1})
//     }
//     handleDecrement=()=>{
//         this.setState({count:this.state.count-1})
//     }
//     render(){
//         return(
//             <div>
//                 <h1>{this.state.subject}</h1>
//                 <button onClick={this.handleChange}>Click</button>
//                 <h1>{this.state.count}</h1>
//                 <button onClick={this.handleIncrement}>Increment</button>
//                 <button onClick={this.handleDecrement}>decrement</button>
//             </div>
//         )
//     }
// }

// import React, { Component } from 'react';
// import './App.css';

// class App extends Component {
//   constructor() {
//     super();
//     this.state = {
//       count: 0
//     };
//   }

//   increaseCount = () => {
//     this.setState({
//       count: this.state.count + 1
//     });
//   }

//   decreaseCount = () => {
//     this.setState({
//       count: this.state.count - 1
//     });
//   }

//   render() {
//     const count = this.state.count;
//     let backgroundColor = 'white';

//     if (count > 10) {
//       backgroundColor = 'blue';
//     } else if (count >= 5) {
//       backgroundColor = 'red';
//     }

//     return (
//       <div style={{ backgroundColor, minHeight: '100vh', padding: '50px' }}>
//         <h1>Count: {count}</h1>
//         <button onClick={this.increaseCount}>Increase</button>
//         <button onClick={this.decreaseCount} style={{ marginLeft: '10px' }}>
//           Decrease
//         </button>
//       </div>
//     );
//   }
// }

// export default App;


// ----------Life Cycle Methods-----11=8=25--------------

// import React, { Component } from 'react'

// export default class App extends Component {
//     constructor(){
//         super()

//         this.state={
//                 count:0
//             }
            
            
//         }
//         handleChange=()=>{
//                 this.setState({count:this.state.count+1})
//             }
//         // ============================================================

//             componentDidMount=()=>{
//                 document.title=`i am mounting ${this.state.count}`
//                 alert("accept cookies")
//             }

//         // ====================================================================

//         componentDidUpdate=()=>{
//             document.title=`i am updating ${this.state.count}`
//         }



//     render() {
//         return (
//         <div>
//             <h1>{this.state.count}</h1>
//             <button onClick={this.handleChange}>Click</button>
//         </div>
//         )
//     }
//     }




// import React, { Component } from 'react'

// export default class App extends Component {
//     constructor(){
//         super()
//         this.state={
//             delete:false
//         }
//     }
//   render() {
//     return (
//       <div>
//         <button onClick={()=>{this.setState({delete:true})}}>Delete</button>
//         {
//             this.state.delete ? null : <User></User>
//         }
//       </div>
//     )
//   }
// }


// class User extends Component{
//     componentWillUnmount=()=>{
//         confirm("do you want to delete permanently")
//     }
//     render(){
//         return(
//             <div>
//                 <h1>Username:JOSHAN</h1>
//                 <h1>PASSWORD: JAIIIII</h1>
//             </div>
//         )
//     }
// }


// =================to avoid props drilling==============
// ====================HOC===============

// import React from 'react'
// import Cart from './Hoc/Cart'
// import Product from './Hoc/Product'

// const App = () => {
//   return (
//     <div>
//         <Cart></Cart>
//         <Product></Product>
//     </div>
//   )
// }

// export default App





// =======================ContextApi===============

// import React from 'react'
// import UserProvider from './Context/ContextApi'
// import Cart from './Context/Cart'
// import Product from './Context/Product'
// import Items from './Context/Items'

// const App = () => {
//   return (
//     <div>
//       <UserProvider>
//         <Cart></Cart>
//         <Product></Product>
//         <Items></Items>
//       </UserProvider>
//     </div>
//   )
// }

// export default App

// ====================toggle using contextApi====================

// import React from 'react'
// import Container from './Theme/Container'
// import "./App.css"
// import Theme, { ThemeContext } from './Theme/ThemeContext'
// const App = () => {
//   return (
//     <div>
//       <ThemeContext.Provider value={Theme}>
//         <Container></Container>
//       </ThemeContext.Provider>
//     </div>
//   )
// }

// export default App

