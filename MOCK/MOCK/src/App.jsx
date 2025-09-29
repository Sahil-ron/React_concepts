import React, { Component } from 'react'
import "./App.css"
import BookA from './BookA'
import PhoneB from './PhoneB';
export default class App extends Component {

  constructor() {
    super();
    this.state = {
      showBookA: false,
      showPhoneB: false
    }
  }

  handleAddBookA = () => {
    this.setState({ showBookA: <BookA></BookA> });
  }

  handleAddPhoneB = () => {
    this.setState({ showPhoneB: <PhoneB></PhoneB> });
  }

  render() {
    return (
      <div>
        <div id='head'>
          <h1>Products</h1>
          <h1>Cart</h1>
        </div>
        <div id="main">
          <div>
            <div id='book1'>
              <div>BOOK A</div>
              <button onClick={this.handleAddBookA} id='btn1'>Add to Cart</button>
            </div>
            <div id='book2'>
              <div>Phone B</div>
              <button onClick={this.handleAddPhoneB} id='btn2'>Add to Cart</button>
            </div>
          </div>
          <div id="Items">
            {this.state.showBookA}
            {this.state.showPhoneB}
          </div>

        </div>
      </div>
    )
  }
}
