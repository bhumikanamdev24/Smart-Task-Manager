import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white/80 backdrop-blur-md shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-800 tracking-tight">
          Smart <span className="text-blue-600">Task Manager</span>
        </h1>
      </div>
    </nav>
  );
};

export default Navbar;
