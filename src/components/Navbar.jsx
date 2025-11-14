import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-2 px-4 sm:px-8 bg-slate-500 text-white">
      {/* Logo */}
      <div className="logo">
        <span className="text-xl font-bold">iTask</span>
      </div>

      {/* Menu */}
      <ul className="flex gap-6 sm:gap-8">
        <li className="cursor-pointer hover:font-bold hover:text-gray-200 transition-all">
          Home
        </li>
        <li className="cursor-pointer hover:font-bold hover:text-gray-200 transition-all">
          Your Tasks
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
