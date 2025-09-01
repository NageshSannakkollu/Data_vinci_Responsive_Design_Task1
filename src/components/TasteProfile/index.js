import React, { useState } from 'react'
import "./index.css"
const TasteProfile = () => {
    const [position,setPosition] = useState(40)

    const handleDrag = (e) => {
        const bar = e.currentTarget.parentElement.getBoundingClientRect();
        let newPos = ((e.clientX- bar.left)/bar.width)*100
        if(newPos < 0) newPos = 0;
        if(newPos > 100) newPos=100;
        setPosition(newPos);
    }
  return (
    <div className='taste_wrapper'>
    <h5 className='umf_scale_title'>TASTE PROFILE</h5>
        <div className='taste_bar'>
            <div className='taste_dot' style={{left:`${position}%`}} draggable onDrag={handleDrag}></div>
        </div>
        <div className='taste_labels'>
            <span>Clean & Intense</span>
            <span>Bold & Intense</span>
        </div>
    </div>
  )
}

export default TasteProfile