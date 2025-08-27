import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css"

function Cart()
{
  const { cartItems, removeFromCart } = useContext(CartContext)

  const totalPrice = cartItems.reduce((sum,item)=>{
    return sum+item.price *(item.quantity || 1);
  },0);

  return(
    <div className="cart-sec">    
     {
      cartItems.length === 0 ?(
        <p>Your cart is empty</p>
      ):(
        cartItems.map((item,index)=>(
            <div key={index} className="cart-items">
              <div className="left-col">
              <img
              src={item.image}
                />
                </div>
                <div className="middle-col">
              <p>{item.name}</p>
              <p>Rs.{item.price}</p>
              <p>Quantity:{item.quantity || 1}</p>
              </div>
              <div className="right-col">
                <button onClick={()=>removeFromCart(item.id)}>Remove</button>
              </div>
              </div>        
          ))       
      )      
     }
      <h3>Total: Rs.{totalPrice}</h3>     
    </div>
  )
}

export default Cart;