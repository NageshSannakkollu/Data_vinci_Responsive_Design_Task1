import React, { useState } from 'react'
import "./index.css"
const UMFScale = () => {
    const umfValues = ["10+","15+","20+","24+","26+","28+","30+"]
    const [active,setActive] = useState("24+")
  return (
    <div>
        <h5 className='umf_scale_title'>UMF™ SCALE</h5>
        <div className='umf_container'>
            {umfValues.map(val => (
                <button 
                key={val} 
                className={`umf_btn ${active===val ? "active":""}`}
                onClick={() => setActive(val)}
                >UMF™ {val}</button>
            ))}
        </div>
    </div>
  )
}

export default UMFScale