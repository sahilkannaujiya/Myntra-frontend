// import googlePlay from "../assets/Google_play.svg";
// import appStore from "../assets/app-store.svg";

const Footer = () => {
  return (
    <footer>
      <div className="footer_container">
        <div className="footer_column">
          <h3>ONLINE SHOPPING</h3>

          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Kids</a>
          <a href="#">Home & Living</a>
          <a href="#">Beauty</a>
          <a href="#">Gift Card</a>
          <a href="#">Myntra Insider</a>
        </div>

        <div className="footer_column">
          <h3>CUSTOMER POLICIES</h3>

          <a href="#">Contact Us</a>
          <a href="#">FAQ</a>
          <a href="#">T&C</a>
          <a href="#">Terms of Use</a>
          <a href="#">Track Order</a>
          <a href="#">Gift Card</a>
          <a href="#">Connect app</a>
        </div>

        <div className="footer_column">
          <h3>EXPERIENCE MYNTRA APP ON MOBILE</h3>

          <div className="app_buttons">
            <img src="/images/Google_Play.svg" alt="Google Play" />
            <img src="/images/app-store.svg" alt="App Store" />
          </div>

          <h3 style={{ marginTop: "20px" }}>KEEP IN TOUCH</h3>

          <div className="social_icons">
            <a href="#">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-youtube"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>
      <hr />

      <div className="copyright">
        <div>
          In case of any concern, <span className="span-elem">Contact Us</span>
        </div>
        <div>© 2023 www.myntra.com. All rights reserved.</div>
        <div>A Flipkart company</div>
      </div>
    </footer>
  );
};

export default Footer;
