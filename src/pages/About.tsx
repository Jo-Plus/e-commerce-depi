import React from "react";
import { assets } from "../assets/frontend_assets/assets";
import Title from "../components/Title";

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* About Us Header */}
      <div className="py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Title text1="ABOUT" text2="US" />
          </div>
          
          {/* Main Content */}
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Image */}
            <div className="lg:w-1/2">
              <img 
                src={assets.about_img} 
                alt="About Forever" 
                className="w-full max-w-md mx-auto rounded-lg shadow-lg"
              />
            </div>
            
            {/* Content */}
            <div className="lg:w-1/2 space-y-6">
              <p className="text-gray-600 leading-relaxed text-lg">
                Forever was born out of a passion for innovation and a desire to revolutionize 
                the way people shop online. Our journey began with a simple idea: to provide a 
                platform where customers can easily discover, explore, and purchase a wide range 
                of products from the comfort of their homes.
              </p>
              
              <p className="text-gray-600 leading-relaxed text-lg">
                Since our inception, we've worked tirelessly to curate a diverse selection of 
                high-quality products that cater to every taste and preference. From fashion and 
                beauty to electronics and home essentials, we offer an extensive collection 
                sourced from trusted brands and suppliers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <div className="w-16 h-0.5 bg-gray-800 mx-auto"></div>
          </div>
          
          <p className="text-gray-600 leading-relaxed text-lg text-center max-w-4xl mx-auto">
            Our mission at Forever is to empower customers with choice, convenience, and 
            confidence. We're dedicated to providing a seamless shopping experience that 
            exceeds expectations, from browsing and ordering to delivery and beyond.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">WHY CHOOSE US</h2>
            <div className="w-16 h-0.5 bg-gray-800 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <img src={assets.quality_icon} alt="Quality" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Quality Assurance:</h3>
              <p className="text-gray-600">
                We meticulously select and vet each product to ensure it meets our stringent 
                quality standards.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <img src={assets.exchange_icon} alt="Convenience" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Convenience:</h3>
              <p className="text-gray-600">
                With our user-friendly interface and hassle-free ordering process, shopping has 
                never been easier.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <img src={assets.support_img} alt="Customer Service" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Exceptional Customer Service:</h3>
              <p className="text-gray-600">
                Our team of dedicated professionals is here to assist you the way, ensuring your 
                satisfaction is our top priority.
              </p>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default About;
