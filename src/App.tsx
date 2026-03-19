import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetails";
import { ScrollToTop } from "./components/ScrollToTop";
import PortfolioPage from "./pages/PortfolioPage";

const App = () => (
  <div className="w-screen h-screen overflow-x-hidden bg-gray-900 text-white" id="main">
    <Router>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
      </Routes>
    </Router>
  </div>
);

export default App;

