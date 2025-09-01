import React from 'react'
import "./index.css"
import UMFScale from '../UMFScale'
import TasteProfile from '../TasteProfile'

const UmfScaleConstants = [
    {
        id:1,
        umfValue:"UMF™ 10+",
        underscoreColor:"#E87722",
    },
    {
        id:2,
        umfValue:"UMF™ 15+",
        underscoreColor:"#E10600",
    },
    {
        id:3,
        umfValue:"UMF™ 20+",
        underscoreColor:"#CE0F69",
    },
    {
        id:4,
        umfValue:"UMF™ 24+",
        underscoreColor:"#830065",

    },
    {
        id:5,
        umfValue:"UMF™ 26+",
        underscoreColor:"#0085CA",
    },
    {
        id:6,
        umfValue:"UMF™ 28+",
        underscoreColor:"#3BAD4E",
    },
    {
        id:7,
        umfValue:"UMF™ 30+",
        underscoreColor:"#203E96",
    },
]

const PaymentPage = () => {
    const clickToAddCart = ()=> {
        console.log("Click On Add to Cart")
    }
  return (
    <div>
        <h5 className='umf_scale_title'>PAYMENT OPTIONS(SELECT ONE)</h5>
        <div className='purchase_refresh_container'>
        <div className='purchase_subscribe_main_container'>
            <div className='purchase_container'>
                <p className='onetime_purchase_title'>One-time purchase</p>
                <p className='usd_price'>$55.88 USD</p>
            </div>
            <div className='purchase_container purchase_container1'>
                <p className='onetime_purchase_title1'>Subscribe & Save 20%</p>
                <p className='usd_price'>$44.70 USD</p>
            </div>
        </div>  
        <p><span><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756616633/SVG_3_y8wym1.png' alt='Refresh' className='refresh'/></span>What is a Subscription?</p>
        </div>
        <h5 className='umf_scale_title'>SELECT QUANTITY</h5>
        <div className='select_quantity_container'>
        <div className='increase_decrease_container'>
            <h1 className='increase_sign'>-</h1>
            <p>1</p>
            <h1 className='increase_sign'>+</h1>
        </div>
        <button className='add_bundle_cart_button' onClick={clickToAddCart}>ADD TO CART</button>
        </div>
        <div className='beauty_bundle_container'>
        <h3 className='umf_scale_title'>Beauty Bundle</h3>
        <div className='beauty_bundle_with_button_container'>
        <div className='beauty_bundle_main_container'>
            <div className='additional_product_container'>
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756618592/066620652678ace2a8b18d99958799a6750696c0_hdxbjs.png' alt='' className='beauty_bundle_images'/>
            <p>UMF 20+</p>
            <select className='select_product_weight'>
                <option>250g</option>
                <option>500g</option>
            </select>
            </div>
            <h1>+</h1>
            <div className='additional_product_container'>
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756618592/327394c3fd8ec3ec3d902b06fa874c76353a27e5_xcl5jq.png' alt='' className='beauty_bundle_images'/>
            <p>UMF 24+</p>
            <select className='select_product_weight'>
                <option>250g</option>
                <option>500g</option>
            </select>
            </div>
            <h1>+</h1>
            <div className='additional_product_container'>
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756618592/999979079a923079d63d37a1077ca3eeb88fd930_kthobw.png' alt='' className='beauty_bundle_images'/>
            <p className='wooden_spoon_title'>Wooden Spoon</p>
        </div>
        </div>
        <div className='add_bundle_cart_with_button_container'>
        <div className='add_bundle_cart_price_container'>
            <p className='main_price'>$478.75 USD</p>
            <h3 className='discount_price'>$430.88 USD</h3>
            <p className='save_percent'>Save 10%</p>
        </div>
        <button type='button' className='beauty_bundle_button'>ADD BUNDLE TO CART</button>
        </div>
        </div>
        </div>
        <div className='color_club_sign_in_button_container'>
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756618590/a4ae2eaca1629c3adae1c7714b22764214572002_cru622.png' alt='color club' className='color_club_image' />
            <span>Colourclub members earn up to  </span>
            <span className='reward_count_number'> 56 </span>
            <span> reward points when buy this item.</span>
            <button className='sign_up_or_login_button'>Sign up or log in</button>
        </div>
        <div className='delivery_estimated_delivery_container'>
        <div>
            <h5 className='umf_scale_title'>DELIVERY</h5>
            <p>FREE DELIVERY ON ORDERS OVER $30</p>
        </div>
        <div>
            <h5 className='umf_scale_title'>ESTIMATED DELIVERY DATE: </h5>
            <p>Jun 9-Jun 13 to</p>
        </div>
        </div>
        <hr/>
        <div>
            <h5 className='umf_scale_title'>AFTER PAY</h5>
            <p>or 4 interest-free payments of $13.97 with <span><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756618668/Button_-_Afterpay_logo_-_Opens_a_dialog_SVG_yzbciz.png' alt='After Pay' className='after_pay_image'/></span></p>
        </div>
        <hr/>
        <UMFScale/>
        <TasteProfile/>
    </div>
  )
}

export default PaymentPage