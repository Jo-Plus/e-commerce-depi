import React from "react";
import { assets } from "../assets/frontend_assets/assets";
import Title from "../components/Title";

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Contact Header */}
      <div className="py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Title text1="CONTACT" text2="US" />
          </div>
          
          {/* Contact Content */}
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Image */}
            <div className="lg:w-1/2">
              <img 
                src={assets.contact_img} 
                alt="Contact Us" 
                className="w-full max-w-md mx-auto rounded-lg shadow-lg"
              />
            </div>
            
            {/* Contact Information */}
            <div className="lg:w-1/2 space-y-8">
              {/* Our Store */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Store</h2>
                <div className="space-y-2 text-gray-600">
                  <p>54709 Willms Station</p>
                  <p>Suite 350, Washington, USA</p>
                  <br />
                  <p>Tel: (415) 555-0132</p>
                  <p>Email: admin@forever.com</p>
                </div>
              </div>
              
              {/* Careers */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Careers at Forever</h2>
                <p className="text-gray-600 mb-4">
                  Learn more about our teams and job openings.
                </p>
                <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  Explore Jobs
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default Contact;
