import { Link } from "react-router-dom";

function Orders(){
     const [allorders,setallorders] = useState([]);
       useEffect(() => {
       axios
         .get("http://localhost:3002/Orders")
         .then((res) => {
           console.log(res.data);
           setallorders(res.data);
         })
         .catch((err) => console.log(err));
     }, []);
     
     
     console.log("STATE:", allorders);
     
      


  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders today</p>
        <Link to={"/"} className="btn">
          Get started
        </Link>
      </div>
    </div>
  );
};

export default Orders