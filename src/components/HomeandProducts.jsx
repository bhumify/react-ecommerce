import Home from "../pages/Home";
import Products from "../pages/Products";
import { useState} from "react";
import Navbar from "./Navbar";

function HomeandProducts()
{
  const[searchTerm,setSearchTerm] = useState("");
  const[selectedCategory, setSelectedCategory] = useState("");
  return(
    <div>
      <Navbar
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm} 
      selectedCategory={selectedCategory}    
      setSelectedCategory={setSelectedCategory}
      />      
      <Home/>
      <Products
      searchTerm={searchTerm}   
      selectedCategory={selectedCategory}
      />
    </div>
  )
}

export default HomeandProducts;

