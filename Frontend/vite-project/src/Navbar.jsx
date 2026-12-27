import { Link } from "react-router-dom";
import { useState } from "react";
function NavBar() {


  return <>
    <nav class="navbar md:navbar-expand " style={{
      backgroundColor: "#fff",
      backgroundColor: "#fbfbfb",
      borderBottom: "1px solid #eee"
    }}>
      <div class="container " id="NavLog" >
        <Link to="/" className="navbar-logo">
  <img
    src="/logo.svg"
    alt="Craftora Logo"
    className="logo-img"
  />
</Link>

        <button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon" aria-hidden="true"></span>
        </button>
        <dialog class="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
          <div class="drawer-header">
            <h5 class="drawer-title" id="navbarDrawerLabel">Menu</h5>
            <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
          </div>
          <div class="drawer-body mb-2 p-2 " style={{ marginLeft: "40px" }}>
            <ul class="nav navbar-nav me-auto">
              <li class="nav-item">
                <Link className="nav-link" aria-current="page" style={{ fontWeight: "400" }} to='/Signup'>Signup</Link>
              </li>
              <li class="nav-item">
                <Link className="nav-link" aria-current="page" style={{ fontWeight: "400" }} to="/About">About</Link>
              </li>
              <li class="nav-item">
                <Link className="nav-link" aria-current="page" style={{ fontWeight: "400" }} to='/Products'>Products</Link >
              </li>
              <li class="nav-item">
                <Link className="nav-link" aria-current="page" style={{ fontWeight: "400" }} to='/Pricing'>Pricing</Link >
              </li>
              <li class="nav-item">
                <Link className="nav-link" aria-current="page" style={{ fontWeight: "400" }} to='/Support'>Support</Link >
              </li>
              <a className="NavDialog" data-bs-toggle="dialog" data-bs-target="#exampleDialog">
                <i style={{ fontSize: "20px", paddingTop: "10px", paddingLeft: "30px", color: "grey" }} class="fa-solid fa-bars"></i>
              </a>
              <dialog class="dialog" id="exampleDialog" aria-labelledby="exampleDialogLabel">
                <div class="dialog-header">

                  <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close" style={{ color: "#555" }}></button>
                </div>
                
                <div class="dialog-body row-6 d-flex">

                
                  <div className="row">
                    <div style={{ paddingBottom: "40px" }}>
                      <Link to="http://localhost:5174/Login"><img src="public/logo.png" style={{ width: "30%", marginLeft: "30px" }} /></Link>
                      <div style={{ color: "#333", marginLeft: "10px", marginTop: "30px" }}>
                        <h5 style={{ marginLeft: "40px" }}>Kite</h5>
                        <p>Trading Platform</p>
                      </div>
                    </div>
                  </div>
                  



                  <div className="row" style={{ paddingRight: "30px", marginBottom: "40px" }}>
                    <div style={{ paddingBottom: "70px" }}>
                      <img src="public/console.svg" style={{ width: "70%", marginBottom: "0px" }} />
                      <div style={{ color: "#333", marginRight: "70px", marginTop: "0px" }}>
                        <h5 style={{ marginLeft: "4px" }}>Console</h5>
                        <p>Backoffice</p>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div style={{ paddingBottom: "40px" }}>
                      <img src="public/kite-connect.svg" style={{ width: "40%", marginLeft: "30px" }} />
                      <div style={{ color: "#333", marginLeft: "10px", marginTop: "30px" }}>
                        <h5 style={{ marginLeft: "40px" }}>Kite Connect</h5>
                        <p>Trading API's</p>
                      </div>
                    </div>
                  </div>


                  <div className="row">
                    <div style={{ paddingBottom: "40px" }}>
                      <img src="public/coin.svg" style={{ width: "30%", marginLeft: "70px" }} />
                      <div style={{ color: "#333", marginLeft: "70px", marginTop: "30px" }}>
                        <h5 style={{ marginLeft: "40px" }}>Coin</h5>
                        <p>Mutual Funds</p>
                      </div>
                    </div>
                  </div>

                </div>




              </dialog>
            </ul>
          </div>
        </dialog>
      </div>
    </nav>
  </>


}

export default NavBar