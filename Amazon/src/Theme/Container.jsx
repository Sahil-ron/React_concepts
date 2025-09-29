import React, { useContext, useState } from 'react'
import Theme, { ThemeContext } from './ThemeContext'

const Container = () => {

    let {dark,light}=useContext(ThemeContext)
    let [toggle,setToggle]=useState(false)

    let handleTheme=()=>{
        setToggle(!toggle)

        let max=document.getElementById("max")

        if (toggle) {
            max.style.backgroundColor=dark.backgroundColor
        }else{
            max.style.backgroundColor=light.backgroundColor
        }
    }

  return (
    <div>
        <div id="max"></div>
        <button onClick={handleTheme}>{toggle ? "DARK":"LIGHT"}</button>
    </div>
  )
}

export default Container