// import { useNavigate } from "react-router-dom";
// import "./Home.css"


// function Home()
// {

//   const navigate = useNavigate();

//   const handleExplore = ()=>{
//     navigate("/Products");
//   }
    
 
//   return(
//     <div className="hero-sec">
//      <div className="left-col">
//      <h1>Your <span>J</span>ourney into Tech Starts Here</h1>
//      <p>Explore endless possibilities with our curated gadgets.</p>
//      <button onClick={handleExplore}>Explore More</button>
//      </div>
//      <div className="right-col">
//      <img src="https://png.pngtree.com/png-vector/20240325/ourmid/pngtree-technology-product-devices-concept-color-png-image_12200981.png" alt="" />
//      </div>
     
//     </div>
    
//   )
// }

// export default Home;

import "./Home.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";




function Home() {
  


  return (
    <div className="hero-sec">
      <div className="left-col">
        <h1>
          Your <span>J</span>ourney into Tech Starts Here
        </h1>
        <p>Explore endless possibilities with our curated gadgets.</p>
       
          <button className="explore-btn">Explore More{" "}
            <FontAwesomeIcon icon={faArrowDown} style={{ color: "#030303", marginLeft: "8px" }} />
             </button>
      </div>
      <div className="right-col">
        <img
          src="https://png.pngtree.com/png-vector/20240325/ourmid/pngtree-technology-product-devices-concept-color-png-image_12200981.png"
          alt=""
        />
      </div>
    </div>
  );
}

export default Home;
