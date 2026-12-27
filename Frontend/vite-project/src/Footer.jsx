

function Footer() {

  return (
    <>
      <div
        className="row mt-5"
        style={{
          columnGap: "20px",
          rowGap: "40px",
          border: "1px solid #eee"
        }}
      >
        <div className="container boder-top mt-5" style={{
          maxWidth: "1200px",
          paddingTop: "40px"
        }}>
          <div className="row mt-5">

            <div className="col">
              <img
                src="public/logo.svg"
                alt="Zerodha Logo"
                style={{ width: "60%" }}
              />
              <p className="text-muted" style={{ fontSize: "13px", opacity: "0.8", paddingTop: "30px" }}>© 2010 - 2025, Zerodha Broking Ltd.
                <br />
                All rights reserved.</p>

              <div className="col ml-3 p-3 social-icons" >
                <a href="#" alt="link twitter" style={{ color: "grey" }}><i style={{ width: "20%", fontSize: "20px" }} class="fa-brands fa-x-twitter"></i></a>
                <a href="#" alt="link facebook" style={{ color: "grey" }}><i style={{ width: "20%", fontSize: "20px" }} class="fa-brands fa-square-facebook"></i></a>
                <a href="#" alt="link insta" style={{ color: "grey" }}><i style={{ width: "20%", fontSize: "20px" }} class="fa-brands fa-instagram"></i></a>
                <a href="#" alt="link linkedin" style={{ color: "grey" }}><i style={{ width: "20%", fontSize: "20px" }} class="fa-brands fa-linkedin-in"></i></a>
              </div>

              <div className="col ml-3 p-3 social-icons" style={{ borderTop: "#eee 1px solid", padding: "0px" }}>

                <a href="#" alt="link youtube" style={{ color: "grey" }}><i style={{ width: "20%", fontSize: "20px", marginTop: "30px", marginLeft: "10px" }} class="fa-brands fa-youtube"></i></a>
                <a href="#" alt="link whatsapp" style={{ color: "grey" }}><i style={{ width: "20%", fontSize: "20px", marginTop: "30px", marginLeft: "10px" }} class="fa-brands fa-whatsapp"></i></a>
                <a href="#" alt="link telegram" style={{ color: "grey" }}><i style={{ width: "20%", fontSize: "20px", marginTop: "30px", marginLeft: "10px" }} class="fa-brands fa-telegram"></i></a>

              </div>


              <div className="data-man col mt-5" style={{ display: "flex" }}>
                <a href="#" alt="googlePlaystore"><img style={{ width: "130px", marginTop: "10px" }} src="public/googlePlayBadge.svg" /></a>
                <a style={{ paddingLeft: "10px" }} href="#" alt="appleStore"><img style={{ width: "120px", color: "white", marginTop: "10px" }} src="public/appstoreBadge.svg" /></a>
              </div>

            </div>

            <div className="col footer-links">
              <h5
                style={{
                  marginBottom: "25px",
                  fontWeight: "600",
                  color: "#444",
                  fontSize: "18px",
                }}
              >
                Company
              </h5>


              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Open demat account</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Minor demat account</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>NRI demat account</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>HUF demat account</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Commodity</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Dematerialisation</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Fund transfer</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>MTF</a><br />
            </div>

            <div className="col footer-links">
              <h5 style={{
                marginBottom: "25px",
                fontWeight: "600",
                color: "#444",
                fontSize: "18px"
              }}>Support</h5>

              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Contact us</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Support portal</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>How to file a complaint?</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Status of your complaints</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Bulletin</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Circular</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Z-Connect blog</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Downloads</a><br />
            </div>

            <div className="col footer-links">
              <h5 style={{
                marginBottom: "25px",
                fontWeight: "600",
                color: "#444",
                fontSize: "18px",
              }}>Account</h5>

              <a href="#" style={{ textDecoration: "none", color: "grey" }}>About</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Philosophy</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Press &amp; Media</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Careers</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Zerodha Cares (CSR)</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Zerodha.tech</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Open source</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Referral program</a><br />
            </div>

            <div className="col footer-links">
              <h5 style={{
                marginBottom: "25px",
                fontWeight: "600",
                color: "#444",
                fontSize: "18px",
              }}>Quick Links</h5>

              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Upcoming IPOs</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Brokerage Charges</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Market Holidays</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Economic Calendar</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Calculator</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Markets</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Sectors</a><br />
              <a href="#" style={{ textDecoration: "none", color: "grey" }}>Gift Nifty</a><br />
            </div>

          </div>

          {/* Disclaimer Section */}
          <div className="row  mt-5">
            <div className="col mt-5 text-muted" style={{ fontSize: "11px", opacity: "0.5" }}>

              <p>
                Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
              </p>

              <p>
                Procedure to file a complaint on SEBI SCORES/SMARTODR: Register on SCORES portal & SMARTODR. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of grievances
              </p>

              <p>
                Smart Online Dispute Resolution | Grievances Redressal Mechanism | Project Jagrook by SEBI
              </p>

              <p>
                Investments in securities market are subject to market risks; read all the related documents carefully before investing.
              </p>

              <p>
                Attention investors: (1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. (2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.


              </p>

              <p>
                India's largest broker based on networth as per NSE. NSE broker factsheet
              </p>
              <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>

              <p>*Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>
              <p>Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).</p>


            </div>
            <p className="p-6 ml-6" style={{
              fontSize: "13px", opacity: "0.57",
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "25px",
              marginTop: "40px",
              paddingTop: "25px",
              borderTop: "1px solid4#eee",
              fontSize: "13px",
              color: "#777"
            }}><span style={{marginLeft:"40px"}}>NSE</span>
              <span style={{marginLeft:"40px"}}>BSE</span>
              <span style={{marginLeft:"40px"}}>MCX</span>
              <span style={{marginLeft:"40px"}}>MSEI</span>
              <span style={{marginLeft:"40px"}}>Terms & Conditions</span>
              <span style={{marginLeft:"40px"}}>Privacy Policy</span>
              <span style={{marginLeft:"40px"}}>Investor Charter</span>
              <span style={{marginLeft:"40px"}}>Sitemap</span>
            </p>

          </div>

        </div>

      </div>
    </>
  )
};

export default Footer;