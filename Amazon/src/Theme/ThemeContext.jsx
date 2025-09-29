import React, { createContext } from 'react'

export let ThemeContext=createContext()

let Theme={
    dark:{
        backgroundColor:"#000000ff"
    },
    light:{
        backgroundColor:"#1ebdd5ff"
    }
    
}

export default Theme