


function Hero() {

  return <>

    <div className="container-fluid px-0" style={{ width: "100%", paddingBottom: "40px", backgroundColor: "#f6f6f6", margin: "0px" }}>
      <div className="row">
        <div className="support-header">
          <h1 style={{ paddingTop: "40px",paddingLeft:"20px"}}>Support Portal</h1>
          <a href="/tickets" className="my-tickets-btn">
            My tickets
          </a>
        </div>
        <div className="row-6">
          <div class="form-field">
            <label for="exampleGhostInput" class="form-label py-4"></label>
            <div class="d-flex align-items-center gap-3 p-3 border rounded-2" style={{ backgroundColor: "white", border: "grey", marginLeft: "30px", marginRight: "50px", paddingLeft: "30px" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" aria-hidden="true" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
              <input style={{ lineHeight: "2.5em", paddingLeft: "10px" }} type="search" class="form-ghost" id="exampleGhostInput" placeholder="Eg:How do I open my account,How do i activate F&O..." aria-label="Search docs"></input>
            </div>
          </div>
        </div>
      </div>
    </div>

  </>
}

export default Hero