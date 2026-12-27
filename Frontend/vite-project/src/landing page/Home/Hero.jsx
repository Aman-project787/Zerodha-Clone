import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom";
function Hero() {



  return <div className="container p-5" style={{marginTop:"50px"}}>
    <div className="row text-center">
       <img src="public/homeHero.png" style={{width:"60%",marginLeft:"230px"}} alt="Hero Img" className="mb-5"/>
       <h1 className="mt-5" style={{fontsize:""}}>
        Invest in everything
       </h1>
       <p style={{fontsize:"90px"}}>Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
       <Link to="./Signup"><button className = 'p-2 theme-primary btn-solid btn-styled' style={{width: "20%",margin:"0 auto"}}  >Sign up for free</button></Link>
    </div>
  </div>
}

export default Hero
