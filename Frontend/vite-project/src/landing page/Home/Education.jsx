

function Education() {

  return <>
       <div className="row mt-6 " style={{marginTop:"50px"}}>
            <div className="col-6 pb-6">
                <img src = "public/Education.svg" alt = "SVG image"/>
            </div>
            <div className="col-6 p-6">
                <div className="row-2 ">
                  <h2 className="fs-2 mb-3">Free and open market education</h2>
                </div>
                <div className="row-2 mt-6 ">
                  <div>
                     <p className="text-muted mt-6">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                  </div>
                  <div>
                    <a className="mt-6" style={{textDecorationLine:"none",width:"70%"}} href ="">Varsity<i class="fa-solid fa-arrow-right-long"></i> </a>
                  </div>
                </div>
                <div className="row-2 mt-6 pt-3">
                  <div>
                     <p className="text-muted mt-5">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                  </div>
                  <div>
                    <a className="mt-6" style={{textDecorationLine:"none"}} href ="">TradingQ&A<i class="fa-solid fa-arrow-right-long"></i> </a>
                  </div>
                </div>
            </div>
       </div>
  </>
}

export default Education
