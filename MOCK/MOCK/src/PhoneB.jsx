import React, { Component } from 'react'
import "./App.css"
export default class PhoneB extends Component {

    constructor() {
        super()

        this.state = {
            count: 0
        }
    }

        handleIncrement = () => {
            this.setState({ count: this.state.count + 1 })
        }
        handleDecrement = () => {
            this.setState({ count: this.state.count - 1 })
        }
   
    render() {
        return (
            <div>
                <div >
                    <div>
                        <h1>Phone B</h1>
                    </div>
                    <div >
                        <h1>{this.state.count}</h1>
                        <div id="btns1">
                            
                            <button onClick={handleDecrement}>-</button>
                             <button onClick={handleIncrement}>+</button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

// import React, { Component } from "react";
// import "./App.css"
// export default class PhoneB extends Component {
//     constructor() {
//         super()

//         this.state = {
//             count: 0
//         }
//     }

//     handleIncrement = () => {
//         this.setState({ count: this.state.count + 1 })
//     }
//     handleDecrement = () => {
//         this.setState({ count: this.state.count - 1 })
//     }
//     render() {
//         return (
//             <div>
//                 <div >
//                     <div>
//                         <h1>Phone B</h1>
//                     </div>
//                     <div >
//                         <center><h1>{this.state.count}</h1></center>
//                         <div id="btns1">
//                             <button onClick={this.handleDecrement}>-</button>
//                             <button onClick={this.handleIncrement}>+</button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         )
//     }
// }