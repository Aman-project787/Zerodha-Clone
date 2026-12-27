import { Link } from 'react-router-dom'
import './Universe.css'

function  Universe(){


     return <>
        <div className="container Universe-Component">
              <div  className="row text-center">
               <h4 className="text-center">Want to know more about our technology stack? Check out the <a href="#" style={{textDecoration:"none"}} alt="tech link">Zerodha.tech</a> blog.</h4>
                    <div className="row mt-3">
                        <h1 style={{fontSize:"30px",opacity:"0.8"}}>The Zerodha Universe</h1>
                        <p style={{fontSize:"22px"}}>Extend your trading and investment experience even further with our partner platforms</p>
                    </div>
                   <div className="row">
                       <div className="col">
                           <img style = {{width:"250px",marginTop:"70px"}}  src = "public/zerodhaFundhouse.png" alt = "fundhouse"/>
                       <p className="text-muted mt-3" style={{fontSize:"14px",opacity:"0.7"}}>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.</p>
                        </div>
                        <div className="col">
                        <img style = {{width:"250px",marginTop:"70px"}}  src = "public/sensibullLogo.svg" alt = "sensibull"/>
                       <p className="text-muted mt-3" style={{fontSize:"14px",opacity:"0.7"}}>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.</p>
                        </div>
                        <div className="col">
                        <img style = {{width:"250px",marginTop:"70px"}}  src = "public/tijori.svg" alt = "tijori"/>
                       <p className="text-muted mt-3" style={{fontSize:"14px",opacity:"0.7"}}>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.</p>
                       </div>
                   </div>
                   <div className="row">
                         <div className="col">
                            <img style = {{width:"250px",marginTop:"70px"}}  src = "public/streak-logo.png" alt = "streak"/>
                       <p className="text-muted mt-3" style={{fontSize:"14px",opacity:"0.7"}}>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.</p>
                        </div>   
                         <div className="col">
                        <img style = {{width:"250px",marginTop:"70px"}}  src = "public/smallcaseLogo.png" alt = "smallcase"/>
                       <p className="text-muted mt-3" style={{fontSize:"14px",opacity:"0.7"}}>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.</p>
                        </div>
                        <div className="col">
                        <img style = {{width:"250px",marginTop:"70px"}}  src = "public/dittoLogo.png" alt = "ditto"/>
                       <p className="text-muted mt-3" style={{fontSize:"14px",opacity:"0.7"}}>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.</p>
                         </div>
                   </div>
               </div>
               <div className="text-center">
                <Link to="/Signup"><button className = 'p-2 theme-primary btn-solid btn-styled  text-centre' style={{width: "20%",margin:"0 auto"}}>Sign up for free</button></Link>
               </div>
              </div>
        
     
     </>


}

export default Universe

