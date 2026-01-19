import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white py-1 border-b shadow-sm w-full">
      {/* Logo */}
      <div className="w-full px-4 sm:px-10 md:px-20 lg:px-30 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <img src="/Logo.png" alt="Storefront Logo" className="h-6 sm:h-8 w-auto" />
        </Link>
        
        {/* Right Buttons */}
        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href="https://studyfirstindonesia.com"
            className="px-3 sm:px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition text-sm sm:text-base"
          >
            Explore Studyfirst
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;