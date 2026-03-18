import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => (
  <nav className="bg-gray-800 text-white px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-center items-center fixed w-screen">
    <div className="w-[1600px] flex flex-col sm:flex-row justify-between items-center">
      <Link
        to="/"
        className="font-bold uppercase text-lg sm:text-2xl mb-2 sm:mb-0"
      >
        Dušan Ilić
      </Link>
      <div>
        {/* <button
          type="button"
          className="text-md sm:text-xl border px-2 sm:py-1  rounded-lg cursor-pointer select-none transition hover:bg-black hover:text-white hover:border-white"
        >
          Subscribe
        </button> */}
      </div>
    </div>
  </nav>
);

export default Navbar;
