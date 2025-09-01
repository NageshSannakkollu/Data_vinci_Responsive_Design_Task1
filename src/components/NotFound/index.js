import { Link } from 'react-router-dom'
import NavBar from '../NavBar'
import './index.css'

const NotFound = () => (
  <div >
  <NavBar/>
  <div className="not_found_container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/not-found-blog-img.png"
      alt="not found"
      className="not_found_img"
    />
    <p>Page Not Found! Please click on Home button to redirect...</p>
    <Link to="/"><button type='button' className='home_button'>Home</button></Link>
    </div>
  </div>
)


  

export default NotFound