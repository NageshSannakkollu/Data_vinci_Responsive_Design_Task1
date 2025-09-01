import React, { useState } from 'react'
import "./index.css"
import Popup from 'reactjs-popup'
const NavBar = () => {
    const [cartValue,setCartValue] = useState(0)
    return (
        <nav className="nav_main_container">
            <div className='nav_main_mobile_view_container'>
                <Popup
                    trigger={<img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553211/SVG_p6a0ca.png' alt='Hamburger Menu' className='hamburger_menu'/>}
                    >
                    <div className='hamburger_menu_main_container'>
                        <ul className='hamburger_menu_list'>
                            <li>Shop</li>
                            <hr className='hr_line'/>
                            <li>Explore</li>
                            <hr className='hr_line'/>
                            <li>About</li>
                            <hr className='hr_line'/>
                            <li>Rewards</li>
                            <hr className='hr_line'/>
                            <li>Contact</li>
                            <hr className='hr_line'/>
                        </ul>
                    </div>
                    
                </Popup>

                <img  src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756702823/new_zealand_honey_logo_bc9zve.svg' alt='logo' className='logo_image' />
                <ul className='nav_link_items'>
                    <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553208/Link_SVG_2_jzue5p.png' alt='profile' className='profile_image'/></li>
                    <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553208/Link_SVG_3_dlqxl3.png' alt='search' className='profile_image'/></li>
                    <li className='cart_container'>
                        <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553211/SVG_2_vlwinf.png' alt='cart' className='cart_image'/>
                        <p className='cart_value'>{cartValue}</p>
                    </li>
                </ul>
            </div>
            <div className='nav_main_desktop_view_container'>
                <h3 className='nav_manuka_question_title'>WHICH MANUKA IS FOR ME ?</h3>
                <ul className='nav_link_items_one'>
                <li>Shop</li>
                <li>Explore</li>
                <li><img  src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756702823/new_zealand_honey_logo_bc9zve.svg' alt='logo' className='logo_image1' /></li>
                <li>About</li>
                <li>Rewards</li>
                <li>Contact</li>
                </ul>
                <ul className='nav_link_items'>
                    <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553208/Link_SVG_2_jzue5p.png' alt='profile' className='profile_image'/></li>
                    <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553208/Link_SVG_3_dlqxl3.png' alt='search' className='profile_image'/></li>
                    <li className='cart_container'>
                        <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553211/SVG_2_vlwinf.png' alt='cart' className='cart_image'/>
                        <p className='cart_value'>{cartValue}</p>
                    </li>
                </ul>
            </div>
    </nav>
  )
}

export default NavBar