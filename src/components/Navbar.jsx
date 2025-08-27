import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css"
import { useNavigate } from "react-router-dom";
import { useState } from "react";


function Navbar({searchTerm,setSearchTerm,setSelectedCategory})
{
  const {cartItems} = useContext(CartContext)
  const navigate = useNavigate();
  const[showDropdown,setShowDropdown] = useState(false)


  return(
    <div className="navbar">
      <div className="navbar-logo">
      <img src="https://static.vecteezy.com/system/resources/previews/023/495/212/non_2x/technology-logo-design-png.png" width="80px" height="80px" alt="image loading.." />
      </div>
      <div className="navbar-search">
      <input
       type="text"
       value={searchTerm}
       onChange={(e)=>setSearchTerm(e.target.value)}
       placeholder="Search Products..."     
       />
       <button>Search</button>
       </div>
       <div className="categories">
       <span>Categories</span>
       <img src="https://creazilla-store.fra1.digitaloceanspaces.com/icons/3234063/drop-down-icon-md.png" width="30px"  onClick={() =>setShowDropdown(!showDropdown)}height="30px" alt="drop down"
       />
       {showDropdown &&(
       <ul className="dropdown"
       >        
          <li className="category-item" onClick={()=>setSelectedCategory("laptop")}>Laptop</li>
           <li className="category-item" onClick={()=>setSelectedCategory("phone")}>Phone</li>
            <li className="category-item" onClick={()=>setSelectedCategory("accessories")}>Accessories</li>
            <li className="category-item" onClick={()=>setSelectedCategory("keyboard")}>Keyboard</li>
            <li className="category-item" onClick={()=>setSelectedCategory("mouse")}>Mouse</li>
            <li className="category-item" onClick={()=>setSelectedCategory("headphone")}>HeadPhone</li>
             <li className="category-item" onClick={()=>setSelectedCategory("monitor")}>Monitor</li>
       </ul>
       )}
       </div>
       <div className="navbar-actions">
      <div className="cart-icon">
       <img src ="https://static.vecteezy.com/system/resources/previews/019/787/018/original/shopping-cart-icon-shopping-basket-on-transparent-background-free-png.png" alt="cart" 
       onClick={()=>navigate("/cart")}
       width="45px" height="35px"/>
       <span>{cartItems.length}</span>
       </div>
       <button>Login</button>
       <img src="https://www.pngall.com/wp-content/uploads/5/Profile-Avatar-PNG-Picture.png" alt="profile" width="30px" height="30px" />
       </div>
    </div>
  )
}

export default Navbar;