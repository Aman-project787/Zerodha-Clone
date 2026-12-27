

function Pricing() {

  return <div className="container" style={{marginTop:"50px"}}>
         <div className="row" style={{paddingTop:"50px"}}>
             <div className="col-4" >
                 <h1  style={{fontSize:"27px",paddingBottom:"20px"}}>Unbeatable pricing</h1>
                 <p style={{fontSize:"16px",lineHeight:"1.2em"}} >We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                 <div>
                  <a style={{textDecorationLine:"none",fontWeight:"revert-layer"}} href ="">See Pricing<i class="fa-solid fa-arrow-right-long" style={{marginLeft:"6px"}}></i> </a>
                 </div>
             </div>
             <div className="col-2"></div>
             <div className="col-6">
                 <div className="row">
                     <div className="col-4 ml-2">
                      <div className="row-1">
                           <img style = {{width:"70%"}} src = "public/pricing0.svg" alt = "SVG image"/>
                      </div>
                      <div className="row-1">
                             <p className="text-muted">Free account <br/>opening</p>
                      </div>
                     </div> 
                     <div className="col-4 ml-2">
                     <img style = {{width:"70%"}} src = "public/pricing-eq.svg" alt = "SVG image"/>
                      <div className="row"><p className="text-muted">Free equity delivery and direct mutual funds</p></div>
                     </div>
                     <div className="col-4 ml-2">
                     <img style = {{width:"70%"}} src = "public/intradayTrades.svg" alt = "SVG image"/>
                      <p className="text-muted">Intraday and F&O</p>
                     </div>
                 </div>
             </div>
         </div>
  </div>
}

export default Pricing
