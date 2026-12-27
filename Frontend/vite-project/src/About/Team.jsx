import { Link } from "react-router-dom"


function Team() {

  return <>
  <div className="container pt-6 pb-6">
          <div className="row text-center p-6 ml-6 mt-5  " >
                 <h2> People</h2>
          </div>
            <div className="mini-container p-6 mb-3">
                <div className="row pl-6 mt-5" style={{fontSize:"1em", lineHeight:"1.4"}}>
               <div className="col-6 p-5 mt-5 text-center mt-3">
                 <img style = {{width:"52%",borderRadius:"60%"}} src = "public/nithinKamath.jpg" alt = "Fouder img"/>
                 <h4 className="mt-3" style={{opacity:"0.79"}}>Nithin Kamath</h4>
                 <h6 style={{opacity:"0.7"}}>Founder,CEO</h6>
                </div>
               <div className="col-6 p-5 mt-3 pr-5" style={{opacity:"0.7",width:"40%"}}>
                <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                <br/>
                <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                <br/>
                <p>Playing basketball is his zen.</p>
                <br/>
                <p>Connect on <Link  style = {{textDecoration:"none"}} to = "/">Homepage</Link> /  <a href = "#" alt="Twitter link" style={{textDecoration:"none"}}> TradingQnA </a> / <a href = "#" alt="Twitter link" style={{textDecoration:"none"}}>Twitter</a></p>
               </div> 
            </div>
          </div>
        </div>
  </>
}

export default Team