import React, { Component, Fragment } from "react";
import Logo from "./Logo";
import Search from "./Search";
export default class Nav extends Component{
    render(){
        return(

            <nav id="nav">
                <Logo></Logo>
                <Search></Search>
            </nav>
                
            
        )
    }
}