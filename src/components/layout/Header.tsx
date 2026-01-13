import { Link } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white py-1 border-b shadow-sm w-full">
      <div className="w-full px-20 lg:px-30 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <img src="/Logo.png" alt="Storefront Logo" className="h-8 w-auto" />
        </Link>
        
        {/* Right Buttons (Desktop) */}
        <div className="flex items-center gap-4">
          <a
            href="https://studyfirstindonesia.com"
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
          >
            Explore Studyfirst
          </a>
        </div>

        {/* Mobile Menu Button */}
        {/* <button
          className="md:hidden p-2 rounded hover:bg-gray-100"
          onClick={() => setOpen(!open)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button> */}
      </div>

      {/* Mobile Menu */}
      {/* {open && (
        <div className="md:hidden bg-white border-t">
          <ul className="flex flex-col p-4 space-y-3">
            <li>
              <a href="#home" className="hover:text-blue-600 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#product" className="hover:text-blue-600 transition">
                Product
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-blue-600 transition">
                About Us
              </a>
            </li>
          </ul>
        </div>
      )} */}
    </header>
  );
};

export default Header;
