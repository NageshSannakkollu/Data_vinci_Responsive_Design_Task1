import React from 'react'
import "./index.css"
const SlideItem = (props) => {
    const {slideDetails} = props
    const{id,imageUrl} = slideDetails
  return (
    <div>
    <div className='slide_item_container'>
        <img src={imageUrl} alt={`slide-${id}`} className='slide_item_image' />
    </div>
    </div>
  )
}

export default SlideItem