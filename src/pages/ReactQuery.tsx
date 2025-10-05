import axios from "axios";
import { useContext } from "react";
import { useQuery } from "react-query";
import { shop } from "../App";
import { assets } from "../assets/frontend_assets/assets";
import { Product } from "../types";

const ReactQuery = () => {
  const { products, currency } = useContext(shop);

  async function getData({ queryKey }: { queryKey: string[] }) {
    console.log(queryKey);

    const data = await axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        return res.data;
      });

    return data;
  }

  const { isLoading } = useQuery(
    "products",
    getData,
    {
      staleTime: 3000,
    }
  );
  console.log("🚀 ~ ReactQuery ~ isLoading:", isLoading);

  // Find the specific t-shirt product
  const tshirtProduct = products.find((product: Product) => 
    product.name === "Men Round Neck Pure Cotton T-shirt" && product.price === 200
  );

  return isLoading ? (
    <div className="flex justify-center items-center min-h-screen">
      <h1 className="text-2xl text-gray-600">Loading ...</h1>
    </div>
  ) : (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="flex flex-col sm:flex-row border w-full justify-start items-center bg-white">
        <div className="flex flex-col justify-center items-center sm:w-1/2 gap-8 p-8">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-6 mr-4">
              <span className="h-0.5 w-10 bg-[#414141]"></span>
              <h2 className="text-[20px] text-[#414141]">OUR BESTSELLERS</h2>
            </div>
            <div>
              <h2 className="text-6xl text-[#414141]">Latest Arrivals</h2>
            </div>
            <div className="flex items-center gap-6">
              <h2 className="text-[20px] text-[#414141]">SHOP NOW</h2>
              <span className="h-0.5 w-10 bg-[#414141]"></span>
            </div>
          </div>
        </div>
        <img src={assets.hero_img} alt="Hero" className="sm:w-1/2" />
      </div>

      {/* Featured Product Section */}
      <div className="py-16 px-4 sm:px-8">
        <div className="flex flex-col items-center justify-center mb-12 gap-4">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-8 bg-[#414141]"></span>
            <h2 className="text-3xl text-[#414141] font-medium">LATEST COLLECTIONS</h2>
            <span className="h-0.5 w-8 bg-[#414141]"></span>
          </div>
          <p className="w-3/4 text-gray-600 text-center">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
          </p>
        </div>

        {/* Product Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product: Product) => (
              <div key={product._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image[0]} 
                    alt={product.name}
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {product.bestseller && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
                      BESTSELLER
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-gray-800 font-medium mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-xl font-bold text-[#414141] mb-3">
                    {currency}{product.price}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {product.sizes.map((size) => (
                        <span key={size} className="border border-gray-300 px-2 py-1 text-xs rounded">
                          {size}
                        </span>
                      ))}
                    </div>
                    <button className="bg-black text-white px-4 py-2 text-sm rounded hover:bg-gray-800 transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured T-shirt Highlight */}
      {tshirtProduct && (
        <div className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col items-center mb-12">
              <h2 className="text-3xl font-medium text-[#414141] mb-4">FEATURED PRODUCT</h2>
              <span className="h-0.5 w-16 bg-[#414141]"></span>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <img 
                  src={tshirtProduct.image[0]} 
                  alt={tshirtProduct.name}
                  className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                />
              </div>
              <div className="md:w-1/2 space-y-6">
                <h3 className="text-2xl font-semibold text-gray-800">
                  {tshirtProduct.name}
                </h3>
                <p className="text-3xl font-bold text-[#414141]">
                  {currency}{tshirtProduct.price}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {tshirtProduct.description}
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Available Sizes:</h4>
                    <div className="flex gap-2">
                      {tshirtProduct.sizes.map((size) => (
                        <button key={size} className="border-2 border-gray-300 px-4 py-2 rounded hover:border-black transition-colors">
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Policy Section */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <img src={assets.exchange_icon} alt="Exchange" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-medium mb-2">Easy Exchange Policy</h3>
              <p className="text-gray-600">We offer hassle free exchange policy</p>
            </div>
            <div className="text-center">
              <img src={assets.quality_icon} alt="Return" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-medium mb-2">7 Days Return Policy</h3>
              <p className="text-gray-600">We provide 7 days free return policy</p>
            </div>
            <div className="text-center">
              <img src={assets.support_img} alt="Support" className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-medium mb-2">Best customer support</h3>
              <p className="text-gray-600">we provide 24/7 customer support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReactQuery;
