const brokerageData = [
    {
      charge: "Brokerage",
      delivery: "Zero Brokerage",
      intraday: "0.03% or ₹20/order whichever is lower",
      futures: "0.03% or ₹20/order whichever is lower",
      options: "Flat ₹20 per executed order",
    },
    {
      charge: "STT/CTT",
      delivery: "0.1% on buy & sell",
      intraday: "0.025% on sell side",
      futures: "0.05% on sell side",
      options: "0.15% on sell side (premium)",
    },
    {
      charge: "Transaction charges",
      delivery: "NSE: 0.00307% | BSE: 0.00375%",
      intraday: "NSE: 0.00307% | BSE: 0.00375%",
      futures: "NSE: 0.00183% | BSE: 0",
      options: "NSE: 0.03553% | BSE: 0.0325%",
    },
    {
      charge: "GST",
      delivery: "18%",
      intraday: "18%",
      futures: "18%",
      options: "18%",
    },
    {
      charge: "SEBI charges",
      delivery: "₹10 / crore",
      intraday: "₹10 / crore",
      futures: "₹10 / crore",
      options: "₹10 / crore",
    },
    {
      charge: "Stamp charges",
      delivery: "0.015% on buy side",
      intraday: "0.003% on buy side",
      futures: "0.002% on buy side",
      options: "0.003% on buy side",
    },
  ];

  const accountData = [
    ["Individual account", "Free"],
    ["Minor account", "Free"],
    ["NRI account", "₹500"],
    ["HUF account", "Free online / ₹500 offline"],
    ["Partnership, LLP and Corporate", "₹500"],
  ];

  const amcData = [
    ["Up to ₹4 lakh", "Free"],
    ["₹4 lakh to ₹10 lakh", "₹100/year + 18% GST"],
    ["Above ₹10 lakh", "₹300/year + 18% GST"],
  ];

  const serviceData = [
    ["Tickertape", "Monthly / Quarterly / Annual", "Free / Pro"],
    ["Smallcase", "Per transaction", "₹100 / ₹10"],
    ["Kite Connect", "Monthly", "₹500 / Free"],
  ];



function Calculator() {

  return (
    <div className="pricing-container">

      <h1>Charges</h1>

      <h2>Brokerage Charges</h2>

      <div className="table-wrapper">
        <table className="pricing-table">

          <thead>
            <tr>
              <th>Charges</th>
              <th>Equity Delivery</th>
              <th>Equity Intraday</th>
              <th>F&O Futures</th>
              <th>F&O Options</th>
            </tr>
          </thead>

          <tbody>
            {brokerageData.map((item) => (
              <tr key={item.charge}>
                <th scope="row">{item.charge}</th>
                <td>{item.delivery}</td>
                <td>{item.intraday}</td>
                <td>{item.futures}</td>
                <td>{item.options}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <div style={{textAlign:"center"}}>
        <p className="calculator-link" style={{fontSize:"20px"}}>
        <a
          href="#"
          target="_blank"
          rel="CALCULATION"
          style={{fontSize:"20px"}}
        >
          Calculate your costs upfront &nbsp; 
        </a>
      using our brokerage calculator</p>
      </div>

      <h2>Charges for Account Opening</h2>

      <div className="table-wrapper">
        <table className="pricing-table">

          <thead>
            <tr>
              <th>Type of Account</th>
              <th>Charges</th>
            </tr>
          </thead>

          <tbody>
            {accountData.map((item) => (
              <tr key={item[0]}>
                <th scope="row">{item[0]}</th>
                <td>{item[1]}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <h2>Demat AMC (Annual Maintenance Charge)</h2>

      <p>Free for the first year for eligible accounts.</p>

      <div className="table-wrapper">
        <table className="pricing-table">

          <thead>
            <tr>
              <th>Value of Holdings</th>
              <th>AMC</th>
            </tr>
          </thead>

          <tbody>
            {amcData.map((item) => (
              <tr key={item[0]}>
                <th scope="row">{item[0]}</th>
                <td>{item[1]}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <h2>Optional Value Added Services</h2>

      <div className="table-wrapper">
        <table className="pricing-table">

          <thead>
            <tr>
              <th>Service</th>
              <th>Billing Frequency</th>
              <th>Charges</th>
            </tr>
          </thead>

          <tbody>
            {serviceData.map((item) => (
              <tr key={item[0]}>
                <th scope="row">{item[0]}</th>
                <td>{item[1]}</td>
                <td>{item[2]}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}
  


export default Calculator