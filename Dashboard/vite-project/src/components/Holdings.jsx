import { useState,useEffect } from "react";
import axios from "axios";
import { Chart} from "react-chartjs-2";
import VerticalBar from "./Chart";

// import {holdings} from '../Data/data';



function Holdings(){
  
  const [allholdings,setallholdings] = useState([]);
  useEffect(() => {
  axios
    .get("http://localhost:3002/allHoldings")
    .then((res) => {
      console.log(res.data);
      setallholdings(res.data);
    })
    .catch((err) => console.log(err));
}, []);


console.log("STATE:", allholdings);

 const data = {
  labels: allholdings.map((stock) => stock.name),
  datasets: [
    {
      label: "Stock Price",
      data: allholdings.map((stock) => stock.price),
      backgroundColor: "rgba(54, 162, 235, 0.5)",
    },
  ],
};

  return (
    <>
    <h3 className="title">Holdings {allholdings.length}</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>
         {allholdings.map((stocks,index) =>{
          const currVal = stocks.price*stocks.qty;
          const isProfit = currVal-stocks.avg*stocks.qty>=0.0;
          const profClass = isProfit?"profit":"loss";
          const dayClass =  stocks.isLoss?"loss":"profit";

          return(
            <tr key = {index} >
            <td>{stocks.name}</td>
            <td>{stocks.qty}</td>
            <td>{stocks.avg}</td>
            <td>{stocks.price}</td>
            <td>{currVal}</td>
            <td className={profClass}>
              {(currVal-stocks.avg*stocks.qty).toFixed(2)}
            </td>
            <td className={profClass}>{stocks.net}</td>
            <td className={dayClass}>{stocks.day}</td>
          </tr>
          );
         })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalBar data = {data}/>
    </>

  
  );
};

export default Holdings