// import React, { Component } from 'react'

// export default class Product extends Component {
//   render(props) {
//     return (
//       <div>
//         <h1>{this.props.data3}</h1>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         <h1>{this.props.data3.name}</h1>
//       </div>
//     )
//   }
// }


// ------------------------------------------------------

// import React, { Component } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         {
//             this.props.data2.map((lio)=>{

//                 console.log(lio);

            
//                 return <div>
//                     <h1>{lio}</h1>
//                 </div>
            
                

//             })
//         }
//       </div>
//     )
//   }
// }


// import React, { Component, Fragment } from 'react'
// import "./App.css"
// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         {
//             this.props.data2.products.map((lio)=>{
//                 console.log(lio);
//                 return <Fragment>
                  
//                     <img src={lio.images[0]} alt="" />  
//                     <b id='desc'>{lio.description}</b> 
                                
//                 </Fragment>
//             })      
//         }
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'

// export default class Product extends Component {
//   render() {
//     return (
//       <div>Product</div>
//     )
//   }
// }


import React, { Fragment } from 'react'
import "./App.css"
const Product = (props) => {
  console.log(props);
  
  return (
    <div>
      {
        props.data2.products.map((x)=>{
          console.log(x);
          
          return <Fragment>
            
          <img src={x.images[0]} alt="" />
          {/* <b>{x.description}</b> */}
          
          </Fragment>
             
        })
      }
    </div>
  )
}

export default Product


// -----------codeshare-------
// import React, { Component, Fragment } from 'react'

// export default class Product extends Component {
//   render(props) {
//     console.log(this.props);
    
//     return (
//       <div>
//         {
//           this.props.data2.products.map((lio)=>{

//             console.log(lio);

//             return <Fragment>
//               <img src={lio.images[0]} alt="" />
//             </Fragment>
            

//           })
//         }
//       </div>
//     )
//   }
// }


// import React from 'react'

// const Product = (props) => {
//   console.log(props);
  
//   return (
//     <div>
//       {
//         props.data3.products.map((max)=>{

//           console.log(max);
          

//         })
//       }
//     </div>
//   )
// }

// export default Product