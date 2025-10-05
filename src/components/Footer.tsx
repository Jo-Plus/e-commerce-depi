import React from "react";
import { assets } from "../assets/frontend_assets/assets";

const Footer: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Newsletter Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Subscribe now & get 20% off</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-800"
            />
            <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Company Logo and Description */}
            <div className="space-y-6">
              <img src={assets.logo} alt="Forever" className="h-8" />
              <p className="text-gray-600 leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                Ipsum has been the industry's standard dummy text ever since the 1500s, when an
                unknown printer took a galley of type and scrambled it to make a type specimen
                book.
              </p>
            </div>
            
            {/* Company Links */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">COMPANY</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/" className="text-gray-600 hover:text-gray-800 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-gray-600 hover:text-gray-800 transition-colors">
                    About us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">
                    Delivery
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Get in Touch */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">GET IN TOUCH</h3>
              <div className="space-y-3 text-gray-600">
                <p>+1-212-456-7890</p>
                <p>contact@foreveryou.com</p>
              </div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600">Copyright 2025@ forever.com - All Right Reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;