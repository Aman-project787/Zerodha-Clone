import { Link } from "react-router-dom"


function OpenAcc() {

  return <div className="container p-5" style={{marginTop:"50px"}}>
    <div className="row text-center">
       <h1 className="mt-5 fs-5 mb-2">
        Open a Zerodha account
       </h1>
       <p>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
       <Link to="/Signup"><button className = 'p-2 theme-primary btn-solid btn-styled' style={{width: "20%",margin:"0 auto"}}>Sign up for free</button></Link>
    </div>
  </div>

}

export default OpenAcc