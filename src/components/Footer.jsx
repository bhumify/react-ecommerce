import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";
import "./Footer.css"


function Footer()
{
  return(
   
      <footer className="footer">
  <div className="footer-brand">
    <img src="https://static.vecteezy.com/system/resources/previews/023/495/212/non_2x/technology-logo-design-png.png" alt="logo" width="50px" />
    <p>Your one-stop shop for the latest gadgets and tech essentials.</p>
  </div>
  <div className="footer-links">
    <h4>Quick Links</h4>
    <ul>
      <li>Home</li>
      <li>Products</li>
      <li>About</li>
      <li>Contact</li>
    </ul>
  </div>
  <div className="footer-support">
    <h4>Support</h4>
    <ul>
      <li>FAQ</li>
      <li>Shipping</li>
      <li>Returns</li>
      <li>Terms & Privacy</li>
    </ul>
  </div>
  <div className="footer-social">
    <h4>Follow Us</h4>
    <FontAwesomeIcon icon={faFacebook} size="2x" color="#4267B2" />
    <FontAwesomeIcon icon={faTwitter} size="2x" color="#1DA1F2" />
    <FontAwesomeIcon icon={faInstagram} size="2x" color="#C13584" />       
  </div>
</footer>
  )
}

export default Footer;