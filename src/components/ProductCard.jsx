import { useContext, useState } from "react";
import "./ProductCard.css"
import { CartContext } from "../context/CartContext";

function ProductCard({id,category,name,price,image,description,specs}){
const[showSpecs,setShowSpecs] = useState(false)
const {addToCart} = useContext(CartContext);

  return(
    <div className="product-card">
    
      <img src={image} alt={name}/>
      <h3>{name}</h3>
      <h4>Rs.{price}</h4>
      <p>{description}.</p>
      <div className="buttons">
      <button onClick={()=>setShowSpecs(!showSpecs)}>
        {
          showSpecs?"HideSpecs":"View Specs"
        }
      </button>

      {showSpecs&&(
      <ul className="specs">
        {
          Object.entries(specs).map(([key,value])=>(
            <li key={key} className="spec-item">
              <strong>{key}:</strong>{value}
            </li>
          ))
        }
        
      </ul>
      )}
      <button onClick={()=>{addToCart({id,name,price,image})
      
      }
    }>Add to Cart</button>
      </div>
      </div>

    
  )
}

export default ProductCard;