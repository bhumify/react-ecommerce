
import HomeandProducts from "./components/HomeandProducts";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./pages/Cart";
import { Routes, Route, useLocation } from 'react-router-dom';



export default function App() {
   const location = useLocation();

  return (
    <div>

  <Routes>
  <Route path="/" element={<HomeandProducts />} />
  <Route path="/cart" element={<Cart />} />
  </Routes>
  {location.pathname !== "/cart" && <Footer />}    
    </div>
  );
}



