import React, { Component, Fragment } from "react";
import Logo from "./Logo";
import Search from "./Search";
import "../App.css"
import Cart from "./Cart";
export default class Nav extends Component{
    render(){
        return(

            <nav id="nav">
                <Logo></Logo>
                <Search></Search>
                <Cart></Cart>
            </nav>
                
            
        )
    }
}