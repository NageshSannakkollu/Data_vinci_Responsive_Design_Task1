import { useState } from 'react'
import NavBar from '../NavBar'
import Slider from 'react-slick'
import SlideItem from '../SlideItem'
import Popup from 'reactjs-popup'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import './index.css'
import PaymentPage from '../PaymentPage'
import { activeProducts, MGOConstants, slideImages, UMFConstants } from '../Constant'


const PrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <img
      src="https://res.cloudinary.com/dksgsqhdk/image/upload/v1756696382/Vector_12_k4jofl.png" // your prev icon image
      alt="Prev"
      className={className}
      style={{ ...style, width: "20px", height: "40px", zIndex: 2 }}
      onClick={onClick}
    />
  );
}

// Custom Next Button
const NextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <img
      src="https://res.cloudinary.com/dksgsqhdk/image/upload/v1756696383/Vector_11_na3hz6.png" // your next icon image
      alt="Next"
      className={className}
      style={{ ...style, width: "20px", height: "40px", zIndex: 2 }}
      onClick={onClick}
    />
  );
}

const HomePage = () => {
    const [activeImage,setActiveImage] = useState(activeProducts[0].imageUrl)
    const newActiveImage = {...slideImages[0],imageUrl:activeImage}
    const currentImages = [newActiveImage,...slideImages]

    const settings = {
        dots: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow:<NextArrow/>,
        prevArrow:<PrevArrow/>
    }

    const ClickOnActiveImage = (targetValue) => {
        setActiveImage(targetValue.imageUrl)
    }
    
  return (
    <div>
        <NavBar/>
    <div className='home_page_main_container'>
    <div className='left_side_home_container'>
    <div className="slider_container">
      <Slider {...settings}>
        {currentImages.map(one => (
            <SlideItem key={one.id} slideDetails ={one} />
        ))}
      </Slider>
    </div>
    <div className='un_ordered_list_items_main_container'>
        <ul className='unordered_list_items'>
            <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553197/Item_Link_3_jiyr4e.png' alt='' className='' /></li>
            <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553204/Item_Link_go0lep.png' alt='' className='' /></li>
        </ul>
        <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553197/Item_Link_2_vjieue.png' alt='' className='men_image'/>
        <ul className='unordered_list_items'>
            <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553198/Item_Link_4_ix1bwy.png' alt='' className='' /></li>
            <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553198/Item_Link_5_e4nbi4.png' alt='' className='' /></li>
        </ul>
        <ul className='unordered_list_items'>
            <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553199/Item_Link_6_blz9b8.png' alt='' className='' /></li>
            <li><img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553199/Item_Link_wg4swf.jpg' alt='' className='' /></li>
        </ul>
    </div>
    </div>
    <div className='right_side_home_container'>
        <h3>Manuka Honey</h3>
        <h3>UMF™ <span className='value_plus'>24+</span></h3>
        <h3>MGO <span className='value_plus'>1122+</span></h3>
        <div className='image_umf_mgo_container'>
            <Popup 
                trigger={<img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756575539/SVG_2_nkwmfk.png' alt='disclaimer' className='disclaimer_image'/>}
            >
                {close => (
                <div className='pop_up_main_container'>
                <div className='umf_main_container'>
                    <p><span className='Umf_popup_title'>UMF </span>is the strength and purity rating of Manuka honey.</p>
                    <div className='umf_popup_main_container'>
                    {UMFConstants.map(umf => {
                        return(
                            <div className='umf_with_popup_container'>
                                <h5 style={{color:`${umf.color}`}} className='umf_label_title'>{umf.label}</h5>
                                <hr style={{backgroundColor:`${umf.color}`}} className='umf_hl_line' />
                            </div>
                        )
                    })}
                    </div>
                    <p>The higher the number, the greater the potency and rarity of Manuka honey.</p>
                </div>
                <div className='umf_main_container'>
                    <p className='umf_main_title'><span className='Umf_popup_title'>MGO </span>is the key natural compound that gives Manuka honey its special antibacterial strength.</p>
                    <div className='umf_popup_main_container'>
                    {MGOConstants.map(umf => {
                        return(
                            <div className='umf_with_popup_container'>
                                <h5 style={{color:`${umf.color}`}} className='umf_label_title'>{umf.label}</h5>
                                <hr style={{backgroundColor:`${umf.color}`}} className='umf_hl_line' />
                            </div>
                        )
                    })}
                    </div>
                    <p>The higher the number, the greater the potency and rarity of Manuka honey.</p>
                </div>
                <div className='close_button_container'>
                    <button type='button' className='close_button' onClick={() => close()}>Close</button>
                </div>
                </div>
                )}
            </Popup>
            <p>What is UMF and MGO ?</p>
        </div>
        <div className='optimizer_rating_review_container'>
        <p>The Optimizer</p>
        <div className='rating_review_container'>
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553191/Container_2_kml3dq.png' alt='rating' className='rating_image'/>
            <p className='reviews_title'>835 Reviews</p>
        </div>
        </div>
        <p>For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is powerfully active, sourced from wild and rugged locations around
            Aotearoa New Zealand and great for almost all uses. It has a full, delicious flavour and your body will love you for it.
        </p>
        <div className='certification_image_container'>
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553191/certifications_uexcvg.png' alt='certification' className='certification_images' />
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553190/certifications_2_e1tln7.png' alt='certification' className='certification_images' />
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553191/certifications_3_hifaid.png' alt='certification' className='certification_images' />
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553191/certifications_4_hryxi8.png' alt='certification' className='certification_images' />
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756553191/certifications_5_eztw5g.png' alt='certification' className='certification_images' />
            <img src='https://res.cloudinary.com/dksgsqhdk/image/upload/v1756576967/certifications_ydls5z.png' alt='certification' className='certification_images' />
        </div>
        <p>SIZE(SELECT ONE)</p>
        <p>Variant 125g| 4.4oz</p>
        {activeProducts.map(product => (
            <img src={product.imageUrl} alt='active Product' className='product_image' onClick={() => ClickOnActiveImage(product)}/>
        ))}
        <PaymentPage/>
    </div>
    </div>
    </div>
  )
}

export default HomePage