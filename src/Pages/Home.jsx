import { useRef, useState } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";

const Home = () => {
  const videos = [
    "/assets/Videos/hero-1.mp4",
    "/assets/Videos/hero-2.mp4",
    "/assets/Videos/hero-3.mp4",
    "/assets/Videos/hero-4.mp4",
  ];

  const [videoIndex, setVideoIndex] = useState(0);

  const nextBtnRef = useRef(null);

  return (
    <div>
      <div className="cotainer">
        <header>
          <div className="head-left">
            <img src="/assets/img/logo.png" alt="" />
            <button>Products</button>
          </div>

          <div className="head-right">
            <p>
              <a href="#">NEXUS</a>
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

        <div
          className="hero-section autoBlur"
          onMouseMove={(e) => {
            gsap.to(nextBtnRef.current, {
              left: e.clientX,
              top: e.clientY,
              ease: "power3.out",
            });
          }}
        >
          <div className="hero-vid">
            <video
              src={videos[videoIndex]}
              loop
              autoPlay
              muted
              playsInline
              className="hero-video"
            >
              <source src="/assets/Videos/hero-1.mp4" type="video/mp4" />
            </video>

            <div className="hero-info">
              <h1>REDEFINE</h1>
              <p>Enter the metagame Layer unleash the Play Economy</p>
              <button>Watch trailer</button>
            </div>

            <h1 className="gamming-text">Gaming</h1>

            <div
              ref={nextBtnRef}
              className="next-btn"
              onClick={() =>
                setVideoIndex((prev) => (prev + 1) % videos.length)
              }
            >
              <p>NEXT</p>
            </div>
          </div>
        </div>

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

        <div className="info-section">
          <h3>Intro the Metagame Layer</h3>
          <p>
            A cross-platform Metagame App, tuning your activity across web2 and
            web3 games into a rewarding adventure.
          </p>

          <div className="info-cards">
            <div className="card autoDisplay">
              <h1>RADIANT</h1>
              <p>
                An Anime and gaming-inspired NFT collaction - IP primed for
                expansion
              </p>
              <video
                src="/assets/Videos/feature-1.mp4"
                loop
                autoPlay
                muted
                playsInline
              ></video>
              <button>COMING SOON</button>
            </div>

            <div className="card autoDisplay">
              <h1>ZIGMA</h1>
              <p>
                A cross-platform Metagame App, tuning your activity across web2
                and web3 games into a rewarding adventure.{" "}
              </p>
              <video
                src="/assets/Videos/feature-2.mp4"
                loop
                autoPlay
                muted
                playsInline
              ></video>
              <button>COMING SOON</button>
            </div>

            <div className="card autoDisplay">
              <h1>NEXUS</h1>
              <p>
                A gamofied social hub, adding a new dimention of play to social
                intraction for web3 communities
              </p>
              <video
                src="/assets/Videos/feature-3.mp4"
                loop
                autoPlay
                muted
                playsInline
              ></video>
              <button>COMING SOON</button>
            </div>

            <div className="card autoDisplay">
              <h1>AZUL</h1>
              <p>
                A cross AI Agent - elavating your GamePlay to Be More fun and
                Productive.
              </p>
              <video
                src="/assets/Videos/feature-4.mp4"
                loop
                autoPlay
                muted
                playsInline
              ></video>
            </div>

            <div className="card autoDisplay">
              <video
                src="/assets/Videos/feature-5.mp4"
                loop
                autoPlay
                muted
                playsInline
              ></video>
            </div>
            <div className="card autoDisplay">
              <h1>MORE COMING SOON</h1>
            </div>
          </div>
        </div>

        <div className="contact-section">
          <p>Join Zentry</p>
          <div className="autoBlur">
            <h1>LET'S BUILD THE NEW AREA OF GAMIMG, TOGETHER</h1>
          </div>

          <button>Contact Us</button>
          <img
            className="img1"
            src="/assets/img/swordman.webp"
            alt="contact-img"
          />
          <img
            className="img2"
            src="/assets/img/contact-1.webp"
            alt="contact-img"
          />
          <img
            className="img3"
            src="/assets/img/contact-2.webp"
            alt="contact-img"
          />
        </div>

        <div className="footer">
          <p>© NOVA 2026, All rights reserved</p>
          <ul>
            <li>
              <i className="ri-youtube-fill"></i>
            </li>
            <li>
              <i className="ri-twitter-x-fill"></i>
            </li>
            <li>
              <i className="ri-instagram-fill"></i>
            </li>
            <li>
              <i className="ri-linkedin-fill"></i>
            </li>
            <li>
              <i className="ri-github-fill"></i>
            </li>
          </ul>
          <p>Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
