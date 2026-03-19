import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <nav className="bg-gray-800 text-white px-4 sm:px-6 lg:px-[80px] py-4 flex flex-col sm:flex-row justify-center items-center fixed w-screen">
      <div
        className={`bg-transparent backdrop-blur-2xl absolute top-0 space-y-2 w-full  transition-all duration-150 ${menuOpen ? "h-screen" : "h-0 overflow-hidden "}`}
      >
        <div className="flex flex-col gap-2 pt-18 pl-5">
          <Link to={"/portfolio"} className="text-lg">
            Portfolio
          </Link>
          <Link to={"/"} className="text-lg">
            Blog
          </Link>
          <div className="text-lg">Contact me</div>
        </div>
      </div>
      <div className="w-full flex flex-col sm:flex-row justify-between items-center relative">
        <div className="font-bold flex items-center gap-3 pr-8 uppercase text-lg sm:text-2xl mb-2 sm:mb-0">
          <div
            className="space-y-[2px] lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="w-5 h-[2px] block bg-white"></span>
            <span className="w-5 h-[2px] block bg-white"></span>
            <span className="w-5 h-[2px] block bg-white"></span>
          </div>
          Dušan Ilić
        </div>
        <div className="lg:flex gap-5 absolute left-1/2 -translate-x-1/2 text-lg hidden">
          <Link to={"/portfolio"}>Portfolio</Link>
          <Link to={"/"}>Blog</Link>
        </div>
        <div className="font-semibold hidden lg:block">Contact me</div>
      </div>
    </nav>
  );
};

export default Navbar;
