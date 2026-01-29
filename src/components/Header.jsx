import React from 'react'
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
            <div className="head-left">
                <Link to="/"><img  src="/assets/img/logo.png" alt=""/></Link>
                <button>Products</button>
            </div>

           <div className="head-right">
            <p>
              <Link to="/">NEXUS</Link>
            </p>
            <p>
              <a href="#">VAULT</a>
            </p>
            <p>
              <Link to="/About">ABOUT</Link>
            </p>
            <p>
              <Link to="/Service">SERVICES</Link>
            </p>
            <p>
              <Link to="/Contact">CONTACT</Link>
            </p>
          </div>
        </header>
  )
}

export default Header
