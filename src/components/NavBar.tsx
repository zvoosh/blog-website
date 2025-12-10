import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => (
  <nav className="bg-white text-black px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center">
    <Link to="/" className="font-bold uppercase text-lg sm:text-2xl mb-2 sm:mb-0">Dusan</Link>
    <div className="space-x-10">
      {/* <Link to="/" className="hover:underline underline-offset-4 text-lg sm:text-xl">Home</Link>
      <Link to="/" className="hover:underline underline-offset-4 text-lg sm:text-xl">Blog</Link>
      <Link to="/" className="hover:underline underline-offset-4 text-lg sm:text-xl">About</Link>
      <Link to="/" className="hover:underline underline-offset-4 text-lg sm:text-xl">Contact</Link> */}
    </div>
    <div>
        <button type="button" className="text-md sm:text-xl border px-2 sm:py-1  rounded-lg cursor-pointer select-none transition hover:bg-black hover:text-white hover:border-white">Subscribe</button>
    </div>
  </nav>
);

export default Navbar;