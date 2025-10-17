import React from 'react'
import './Footer.css'
import footer_logo from '../../assets/footer_logo.svg'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-top">
        <div className="footer-top-left">
          {/*
            <img src={footer_logo} alt="" />*/}
            <p>I am a frontend developer based in India, passionate about creating intuitive and responsive web interfaces. While I’m just starting out in the industry, I’ve built a solid foundation in technologies like HTML, CSS, JavaScript, and React through personal projects and coursework. I'm excited to begin my professional journey and contribute to innovative teams building impactful digital experiences.</p>
        </div>
        <div className="footer-top-right">
            <div className="footer-email-input">
              
                <img src={user_icon} alt="" />
                <input type="email" placeholder='Enter your email' />
            </div>
            <div className="footer-subscribe">Subscribe</div>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bottom-left">© 2025 Vivek Antony. All rights reserved.</p>
        <div className="footer-bottom-right">
            <p>Term of Services</p>
            <p>Privacy Policy</p>
            <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
