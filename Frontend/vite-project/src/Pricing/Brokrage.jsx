


function Brokrage() {

  return <>
    <div className="container">
      <div className="row pl-5 mt-5" style={{width:"100%",paddingTop:"100px"}}>
        <div className="col-2 text-center" style={{width:"30%"}}>
          <img src="public/PricingEquity.svg" alt="equity0" style = {{width:"250px"}}/>
          <h1 style={{fontSize:"28px",paddingBottom:"20px"}}>Free equity delivery</h1>
          <p style = {{color:"grey",fontSize:"17px"}}>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>
        <div className="col-2 text-center  pl-5" style={{width:"30%",paddingLeft:"50px"}}>
          <img src="public/intradayTrades.svg" alt="equity20" style = {{width:"250px"}}/>
          <h1 style={{fontSize:"27px",paddingBottom:"20px"}}>Intraday and F&O trades</h1>
          <p style = {{color:"grey",fontSize:"17px"}}>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>
        <div className="col-2 text-center  pl-5" style={{width:"30%",paddingLeft:"50px"}}>
          <img src="public/pricingMF.svg" alt="equity0" style = {{width:"250px"}}/>
          <h1 style={{fontSize:"28px",paddingBottom:"20px"}}>Free direct MF</h1>
          <p style = {{color:"grey",fontSize:"17px"}}>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
    </div>

  </>
}

export default Brokrage
