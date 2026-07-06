import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div className="app">
        <ScrollToTop />
        {/* NAVBAR */}
        <nav style={styles.nav}>
          <div style={styles.logo}>Auto Tint Pro</div>

          <div style={styles.links}>
            <Link to="/" style={styles.link}>
              Home
            </Link>
            <Link to="/about" style={styles.link}>
              About
            </Link>
            <Link to="/gallery" style={styles.link}>
              Gallery
            </Link>
            <Link to="/contact" style={styles.link}>
              Contact
            </Link>
          </div>
        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "70px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(10px)",
    zIndex: 1000,
    color: "white",
  },

  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },

  links: {
    display: "flex",
    gap: "20px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  },
};

export default App;
