import "./App.css";

function App() {
  const products = [
  {
    id: 1,
    title: "Apple iPhone 15",
    price: "79,999",
    image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg",
  },
  {
    id: 2,
    title: "Boat Headphones",
    price: "1,999",
    image: "https://m.media-amazon.com/images/I/61u1VALn6JL._SX679_.jpg",
  },
  {
    id: 3,
    title: "Laptop",
    price: "54,999",
    image: "https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg",
  },
  {
    id: 4,
    title: "Smart Watch",
    price: "2,999",
    image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._SX679_.jpg",
  },
];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">amazon</div>

        <div className="search">
          <input type="text" placeholder="Search Amazon" />
          <button>Search</button>
        </div>

        <div className="nav-links">
          <p>Hello, Sign In</p>
          <p>Returns & Orders</p>
          <p>Cart 🛒</p>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to Amazon</h1>
        <p>Shop millions of products at amazing prices.</p>
      </div>

      {/* Products */}
      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>₹{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer>
  <div className="backToTop">
    Back to top
  </div>

  <div className="footerTop">
    <div>
      <h3>Get to Know Us</h3>
      <p>About Amazon</p>
      <p>Careers</p>
      <p>Press Releases</p>
      <p>Amazon Science</p>
    </div>

    <div>
      <h3>Connect with Us</h3>
      <p>Facebook</p>
      <p>Twitter</p>
      <p>Instagram</p>
    </div>

    <div>
      <h3>Make Money with Us</h3>
      <p>Sell on Amazon</p>
      <p>Amazon Global Selling</p>
      <p>Become an Affiliate</p>
      <p>Advertise Your Products</p>
    </div>

    <div>
      <h3>Let Us Help You</h3>
      <p>Your Account</p>
      <p>Returns Centre</p>
      <p>100% Purchase Protection</p>
      <p>Help</p>
    </div>
  </div>

  <div className="footerMiddle">
    <div>
      <h4>AbeBooks</h4>
      <p>Books, art & collectibles</p>
    </div>

    <div>
      <h4>Amazon Web Services</h4>
      <p>Scalable Cloud Computing Services</p>
    </div>

    <div>
      <h4>Audible</h4>
      <p>Download Audio Books</p>
    </div>

    <div>
      <h4>IMDb</h4>
      <p>Movies, TV & Celebrities</p>
    </div>

    <div>
      <h4>Amazon Music</h4>
      <p>Stream millions of songs</p>
    </div>
  </div>

  <div className="footerBottom">
    <p>Conditions of Use & Sale</p>
    <p>Privacy Notice</p>
    <p>Interest-Based Ads</p>
    <p>© 2026 Amazon Clone</p>
  </div>
</footer>
    </div>
  );
}

export default App;