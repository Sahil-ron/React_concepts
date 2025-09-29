// import React, { Component } from 'react'
// import Data from './Data'
// export default class App extends Component {
//   constructor(){
//     super()
//     this.name ="Sahil"
//   }
//   render() {
//     return (
//       <div>
//         <Data data={this.name}></Data>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'
// import Data from "./Data"
// export default class extends Component {
//   render() {
//     return (
//       <div>
//         <Data data={{name:"Hiii how are you...... byeeee..."}}></Data>
//       </div>
//     )
//   }
// }

// -----------------------

// import React, { Component } from 'react'
// import Data from './Data'

// export default class App extends Component {
//   constructor(){
//     super()

//     this.name="darshan"

//   }

//   render() {
//     return (
//       <div>
//         <Data max={this.name}></Data>
//       </div>
//     )
//   }
// }



// import React, { Component } from 'react'
// import Data from './Data'


// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Data data={{name:"dinga",age:100,place:"uganda"}}></Data>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'
// import Data from './Data'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Data data={["shoes","dress","bike","cars"]}></Data>
//       </div>
//     )
//   }
// }



// import React, { Component } from 'react'
// import JSON from "./data.json"
// import Data from './Data'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Data data={JSON}></Data>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
        
//       </div>
//     )
//   }
// }

// import React from 'react'
// import Data from "./Data"
// import Cart from "./Cart"
// import Product from "./Product"
// import JSON from "./data.json"
// const App = () => {
//   return (
//     <div>
//       <Data data={<Cart data1={<Product data2={JSON}></Product>}></Cart>}></Data>
//     </div>
//   )
// }

// export default App


import React from 'react'
import Data from "./Data"
import Cart from "./Cart"
import Product from "./Product"
import JSON from "./data.json"
const App = () => {
  return (
    <div>
      <Data data={<Cart data1={<Product data2={JSON}></Product>}></Cart>}></Data>
    </div>
  )
}

export default App

// ------------codeshare-----------
// import React, { Component } from 'react'
// import JSON from "./data.json"
// import Data from './Data'
// import Cart from './Cart'
// import Product from './Product'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Data data={<Cart data1={<Product data2={JSON}></Product>}></Cart>}></Data>
//       </div>
//     )
//   }
// }



// import React from 'react'
// import Data from './Data'
// import Cart from './Cart'
// import Product from './Product'
// import JSON from "./data.json"

// const App = () => {
//   return (
//     <div>
//      <Data data1={<Cart data2={<Product data3={JSON}></Product>}></Cart>}></Data>
//     </div>
//   )
// }

// export default App
