


function  RightSection({  Title2,imageDescription2,Link3,imageURL2,icon}) {

  return <>
        <div className="container">
           <div className="row">
            <div className="col-6 p-5 pr-5 mt-5" style={{paddingLeft:"140px",paddingRight:"120px",paddingTop:"80px"}}>
                   <h2 style={{fontSize:"25px",marginTop:"50px",paddingBottom:"20px"}}>{Title2}</h2>
                   <p style={{fontSize:"17px",lineHeight:"30px",opacity:"0.7"}}>{imageDescription2}</p>
                   <div className="col mt-5 pl-2">
                       <a href="#" alt="link1" style={{textDecoration:"none",marginleft:"30px",fontSize:"19px"}}>{Link3}<img src={icon} style={{width:"16px",color:"blue",paddingLeft:"6px"}} alt="arrow"/></a>
                   </div>
                   </div>
                  <div className="col-6 ml-5">
                   <img  className= "p-5" style  ={{width:"110"}} src={imageURL2} alt="img content"/>
                </div>
           </div>
        </div>
  </>
}

export default RightSection