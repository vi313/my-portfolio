import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>{/*
      <img src={profile_img} alt="" className='profile-img' />
      */}
      <h1><span>I'm Vivek Antony ,</span> frontend developer based in India.</h1>
      <p>I am a passionate frontend developer from Kerala, India, eager to kickstart my career in the tech industry. With a strong foundation in HTML, CSS, JavaScript, and React, I am enthusiastic about building user-friendly and visually appealing web applications. I'm actively looking for opportunities where I can grow, contribute to real-world projects, and continue learning in a collaborative environment.</p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
        <div className="hero-resume">My resume</div>
      </div>
    </div>
  )
}

export default Hero
