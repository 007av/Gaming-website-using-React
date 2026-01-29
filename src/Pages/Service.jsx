import Footer from "../Components/Footer"
import Header from "../Components/Header"



const Service = () => {
  return (
    <>
    <Header/>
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
        <Footer/>
    </>
 
  )
}

export default Service
