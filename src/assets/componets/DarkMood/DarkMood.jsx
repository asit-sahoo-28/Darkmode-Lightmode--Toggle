import React, { useState } from 'react'
import "./DarkMood.css"
const DarkMood = () => {
    const [darkMood,setDarkMood]=useState(false);
     
    const toggleMood=()=>{
        setDarkMood(!darkMood);
    }

  return (
    <div className={darkMood?"dark-mode":"light-mode"}>
        <h1>Dark Mood Toggle</h1>
        <label className='switch'>
            <input type="checkbox" checked={darkMood}onChange={toggleMood}/>
            <span className='slider round'></span>
        </label>

        <span className='mode-text'>
            {darkMood?"Dark Mode":"Light Mode"}
        </span>

    </div>
  )
}

export default DarkMood