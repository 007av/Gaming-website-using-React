import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'


const Contact = () => {
  return (
    <>
    <Header/>
    <div className="contact-section">
            <p>Join Zentry</p>
            <div className="autoBlur">
                <h1>LET'S BUILD THE NEW AREA OF GAMIMG, TOGETHER</h1>
            </div>
            
            <button>Contact Us</button>
            <img className="img1" src="/assets/img/swordman.webp" alt="contact-img"/>
            <img className="img2" src="/assets/img/contact-1.webp" alt="contact-img"/>
            <img className="img3" src="/assets/img/contact-2.webp" alt="contact-img"/>
        </div>
        <Footer/>
    </>
    
  )
}

export default Contact
