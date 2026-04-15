import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Context
import { AppProvider } from "./context/AppContext";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Diseases from "./pages/Diseases";
import Stories from "./pages/PatientStories";
import FaqSection from "./pages/FaqSection";
// import Contact from "./pages/Contact";

// Global styles
import "./styles/global.css";

function App() {
  return (
    <AppProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          { <Route path="/diseases" element={<Diseases />} /> }
          {<Route path="/stories" element={<Stories />} /> }
          {<Route path="/faq" element={<FaqSection />} /> }
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Routes>

        <Footer />
      </Router>
    </AppProvider>
  );
}

export default App;