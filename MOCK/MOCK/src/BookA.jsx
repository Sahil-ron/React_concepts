import React, { Component } from "react";
import "./App.css"
export default class BookA extends Component {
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
                        <h1>Book A</h1>
                    </div>
                    <div >
                        <center><h1>{this.state.count}</h1></center>
                        <div id="btns2">
                        <button onClick={this.handleDecrement}>-</button>
                        <button onClick={this.handleIncrement}>+</button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
