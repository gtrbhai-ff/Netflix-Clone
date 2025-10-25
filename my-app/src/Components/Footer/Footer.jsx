import React from 'react'
import "./Footer.css"
import youtube_icon from "../../assets/youtube_icon.png"
import twitter_icon from "../../assets/twitter_icon.png"
import instagram_icon from "../../assets/instagram_icon.png"
import facebook_icon from "../../assets/facebook_icon.png"

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={facebook_icon} alt='gtr'/>
        <img src={instagram_icon} alt='gtr'/>
        <img src={twitter_icon} alt='gtr'/>
        <img src={youtube_icon} alt='gtr'/>
      </div>

      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Invester Relations</li>
        <li>Jobs</li>
        <li>Tems of Use</li>
        <li>Privicy</li>
        <li>Legal Notice</li>
        <li>Cookie Preference</li>
        <li>Cooperate Information</li>
        <li>Contact Us</li>
      </ul>
    <p className='copyright'>Copyright - 2025. All rights are reseved by Bharath G.</p>
    </div>
  )
}

export default Footer
