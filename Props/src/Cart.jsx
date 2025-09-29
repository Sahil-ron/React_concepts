// import React, { Component } from 'react'
// import Product from "./Product"
// export default class Cart extends Component {
//   render(props) {
//     return (
//       <div>
//         <Product data3={this.props.data2}></Product>
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'
// import Product from "./Product"
// export default class Cart extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <Product data3={this.props.data2}></Product>
//       </div>
//     )
//   }
// }

// --------------------------------------------------------------
// import React, { Component } from 'react'

// export default class Cart extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <h1>{this.props.data1.name}</h1>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'
// import Product from './Product';

// export default class Cart extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <Product data2={this.props.data1}></Product>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'
// import Product from './Product';

// export default class Cart extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <Product data2={this.props.data1}></Product>
//       </div>
//     )
//   }
// }





import React from 'react'

const Cart = (props) => {
  console.log(props);
  
  return (
    <div>
      {
        props.data1
      }
    </div>
  )
}

export default Cart


