import React, { useState } from "react";
import { assets } from "../assets/frontend_assets/assets";
import { Link, NavLink, useNavigate } from "react-router-dom";
const Navbar: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const navigate = useNavigate();
  return (
    <div className="flex w-full justify-between items-center p-3 px-4 sm:p-4 sm:px-9 shadow-sm bg-white border-b fixed top-0 left-0 right-0 z-50">
      <Link to="/" className="cursor-pointer">
        <img src={assets.logo} alt="FOREVER" className="w-24 sm:w-32 md:w-36 hover:opacity-80 transition-opacity" />
      </Link>
      <ul className="hidden sm:flex gap-8 text-sm text-gray-700 font-medium">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `py-2 px-3 transition-colors hover:text-black ${
              isActive ? 'text-black font-semibold' : ''
            }`
          }
        >
          <h2>HOME</h2>
        </NavLink>
        <NavLink 
          to="/collection" 
          className={({ isActive }) => 
            `py-2 px-3 transition-colors hover:text-black ${
              isActive ? 'text-black font-semibold' : ''
            }`
          }
        >
          <h2>COLLECTION</h2>
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => 
            `py-2 px-3 transition-colors hover:text-black ${
              isActive ? 'text-black font-semibold' : ''
            }`
          }
        >
          <h2>ABOUT</h2>
        </NavLink>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => 
            `py-2 px-3 transition-colors hover:text-black ${
              isActive ? 'text-black font-semibold' : ''
            }`
          }
        >
          <h2>CONTACT</h2>
        </NavLink>
      </ul>
      <div className="flex items-center gap-3 sm:gap-6">
        <img src={assets.search_icon} alt="" className="w-4 sm:w-5 cursor-pointer hover:opacity-70 transition-opacity" />
        <div className="group relative">
          <img
            src={assets.profile_icon}
            alt=""
            className="w-4 sm:w-5 cursor-pointer hover:opacity-70 transition-opacity"
            onClick={() => navigate("/login")}
          />
          <div className="group-hover:flex hidden absolute right-0 flex-col gap-3 p-4 sm:p-6 rounded-lg text-gray-500 border-2 mt-2 bg-white shadow-lg min-w-32">
            <p className="cursor-pointer hover:text-black text-sm">My Profile</p>
            <p className="cursor-pointer hover:text-black text-sm">Orders</p>
            <p className="cursor-pointer hover:text-black text-sm">Logout</p>
          </div>
        </div>
        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} alt="" className="w-4 sm:w-5 min-w-4 sm:min-w-5 hover:opacity-70 transition-opacity" />
          <p className="absolute right-[-5px] bottom-[-5px] w-3 h-3 sm:w-4 sm:h-4 text-center leading-3 sm:leading-4 bg-black rounded-full text-white text-[10px] sm:text-[12px]">
            10
          </p>
        </Link>
        <img
          src={assets.menu_icon}
          className="w-5 h-5 sm:hidden cursor-pointer hover:opacity-70 transition-opacity"
          alt=""
          onClick={() => setVisible(true)}
        />
      </div>
      {/* Mobile sidebar */}
      <div
        className={`fixed top-0 right-0 bottom-0 overflow-hidden bg-white transition-all duration-300 ease-in-out z-50 shadow-lg ${
          visible ? "w-64" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-700 h-full">
          {/* Header */}
          <div 
            onClick={() => setVisible(false)}
            className="flex items-center gap-3 p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <img src={assets.dropdown_icon} alt="" className="w-4 h-4 rotate-180" />
            <p className="font-medium">Close Menu</p>
          </div>
          
          {/* Navigation Links */}
          <div className="flex-1">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `block py-4 pl-6 border-b hover:bg-gray-50 transition-colors ${
                  isActive ? 'bg-gray-100 text-black font-semibold border-r-2 border-black' : ''
                }`
              }
              onClick={() => setVisible(false)}
            >
              <h2>HOME</h2>
            </NavLink>
            <NavLink 
              to="/collection" 
              className={({ isActive }) => 
                `block py-4 pl-6 border-b hover:bg-gray-50 transition-colors ${
                  isActive ? 'bg-gray-100 text-black font-semibold border-r-2 border-black' : ''
                }`
              }
              onClick={() => setVisible(false)}
            >
              <h2>COLLECTION</h2>
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `block py-4 pl-6 border-b hover:bg-gray-50 transition-colors ${
                  isActive ? 'bg-gray-100 text-black font-semibold border-r-2 border-black' : ''
                }`
              }
              onClick={() => setVisible(false)}
            >
              <h2>ABOUT</h2>
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                `block py-4 pl-6 border-b hover:bg-gray-50 transition-colors ${
                  isActive ? 'bg-gray-100 text-black font-semibold border-r-2 border-black' : ''
                }`
              }
              onClick={() => setVisible(false)}
            >
              <h2>CONTACT</h2>
            </NavLink>
          </div>
          
          {/* Footer */}
          <div className="p-4 border-t bg-gray-50">
            <p className="text-xs text-gray-500 text-center">© 2025 Forever</p>
          </div>
        </div>
      </div>
      
      {/* Overlay */}
      {visible && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setVisible(false)}
        />
      )}
    </div>
  );
};

export default Navbar;
