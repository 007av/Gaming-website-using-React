import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";


const About = () => {
  return (
    <>
    <Header/>
     <div className="about-section">
      <p>Welcome to Zentry</p>
      <div className="autoBlur">
        <h1>DISCOVER THE WOLRD LARGEST SHARED ADVENTURE</h1>
      </div>
      <img
        className="stones-img"
        src="/assets/img/stones.png"
        alt="stone img"
      />
      <div className="image-box autoTakeFull">
        <img src="/assets/img/about.webp" alt="about img" />
      </div>
      <h4>Game of Games Begains Your Life, now an epic MMORPG</h4>
      <h5>
        Zenytry Unites Every Player from Countless games and platforms, Both
        digital and Physical, into Unified Play Economy.
      </h5>
    </div>
    <Footer/>
    </>
   
  );
};

export default About;
