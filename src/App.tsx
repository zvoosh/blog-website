import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetails";

const App: React.FC = () => (
  <div className="w-screen h-screen overflow-x-hidden">
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </Router>
  </div>
);

export default App;
