import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, MapPin, User, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";

const Header = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
}) => {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const categories = ["All", "Electronics", "Jewelry", "Clothing"];

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-2 space-x-2 md:space-x-4">
        {/* Amazon Logo */}
        <Link
          to="/"
          className="flex items-center border border-transparent hover:border-white p-1"
        >
          <span className="text-2xl font-bold tracking-tight text-amber-500">
            amazon
          </span>
          <span className="text-xs text-white self-end mb-1">.clone</span>
        </Link>

        {/* Deliver To */}
        <div className="hidden md:flex items-center text-xs border border-transparent hover:border-white p-1 cursor-pointer">
          <MapPin className="h-4 w-4 mr-1 text-gray-300" />
          <div>
            <p className="text-gray-400">Deliver to</p>
            <p className="font-bold">Ethiopia</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 flex items-center h-10 rounded-md overflow-hidden bg-amber-500 hover:bg-amber-600 focus-within:ring-2 focus-within:ring-amber-400">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-full bg-gray-100 text-slate-800 text-xs px-2 border-r focus:outline-none cursor-pointer hidden sm:block"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-full px-3 text-slate-900 focus:outline-none text-sm"
            placeholder="Search Amazon"
          />

          <button
            onClick={() => navigate("/")}
            className="px-4 text-slate-800 hover:text-slate-950"
          >
            <Search className="h-5 w-5" />
          </button>
        </div>

        {/* Account / Logout */}
        {user ? (
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="flex items-center text-xs border border-transparent hover:border-white p-1 cursor-default">
              <User className="h-4 w-4 mr-1 text-amber-400" />
              <div>
                <p className="text-amber-400 font-medium line-clamp-1">
                  Hello, {user.name || user.email || "User"}
                </p>
                <p className="font-bold hidden sm:block">Account & Lists</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="flex items-center text-xs text-red-400 hover:text-red-300 border border-transparent hover:border-red-400 p-1 rounded transition-colors"
            >
              <LogOut className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline font-bold">Sign Out</span>
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center text-xs border border-transparent hover:border-white p-1"
          >
            <User className="h-4 w-4 mr-1" />
            <div>
              <p className="text-gray-300">Hello, sign in</p>
              <p className="font-bold hidden sm:block">Account & Lists</p>
            </div>
          </Link>
        )}

        {/* Cart Icon */}
        <Link
          to="/cart"
          className="flex items-center border border-transparent hover:border-white p-1"
        >
          <div className="relative flex items-center">
            <ShoppingCart className="h-7 w-7" />
            <span className="absolute -top-1 right-2 bg-amber-500 text-slate-900 text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
              {totalItems}
            </span>
          </div>
          <span className="font-bold text-sm hidden md:inline mt-2">Cart</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
