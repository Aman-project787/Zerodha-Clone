

function LeftSection({ imageURL, Title, imageDescription, Link1, Link2, googlePlaystore, appleStore,icon }) {

    return <>
        <div className="container mt-5" style={{paddingTop:"70px"}}>
            <div className="row p-5">
                <div className="col-6 ">
                   <img  className= "p-5" style  ={{width:"100%"}} src={imageURL} alt="img content"/>
                </div>
                <div className="col-6 p-5 pr-5 mt-5" style={{paddingLeft:"140px",paddingRight:"120px"}}>
                   <h2 style={{fontSize:"25px",marginTop:"50px",paddingBottom:"20px"}}>{Title}</h2>
                   <p style={{fontSize:"17px",lineHeight:"30px",opacity:"0.7"}}>{imageDescription}</p>
                   <div className="col mt-5 pl-2">
                       <a href="#" alt="link1" style={{textDecoration:"none",marginleft:"30px",fontSize:"19px",color:"blue"}}>{Link1}<img src={icon} style={{width:"20px",Color:"blue",paddingLeft:"6px"}} alt="arrow"/></a>
                       
                       <a href="#" alt="link2" style={{textDecoration:"none",marginLeft:"60px",fontSize:"19px",color:"blue"}}>{Link2}<img src={icon} style={{width:"20px",Color:"blue",paddingLeft:"6px"}} alt="arrow"/></a>
                   </div>
                   <div className="data-man col mt-5">
                      <a style ={{marginRight:"30px"}} href="#" alt="googlePlaystore"><img src={googlePlaystore}/></a>  
                      <a style ={{marginLeft:"10px"}} href="#" alt="appleStore"><img src={appleStore}/></a> 
                   </div>
                </div>
            </div>
        </div>
  
  </>
}

export default LeftSection