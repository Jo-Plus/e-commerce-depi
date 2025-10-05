import { useContext, useEffect, useState, useCallback } from "react";
import { shop } from "../App";
import ProductItem from "../components/ProductItem";
import { assets } from "../assets/frontend_assets/assets";
import Title from "../components/Title";
import { Product } from "../types";

const Collection: React.FC = () => {
  const context = useContext(shop);
  if (!context) {
    throw new Error("Collection must be used within a shop provider");
  }
  const { products } = context;
  const [show, setShow] = useState<boolean>(true);
  const [filter, setFilter] = useState<Product[]>([]);
  const [category, setCategory] = useState<string[]>([]);
  const [subCategory, setSubCategory] = useState<string[]>([]);
  const [sortType, setSortType] = useState<string>("relavent");

  useEffect(() => {
    setFilter(products);
  }, [products]);

  function cateogryFun(e: React.ChangeEvent<HTMLInputElement>) {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((el) => el !== e.target.value));
    } else {
      setCategory([...category, e.target.value]);
    }
  }
  function subCateogryFun(e: React.ChangeEvent<HTMLInputElement>) {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((el) => el !== e.target.value));
    } else {
      setSubCategory([...subCategory, e.target.value]);
    }
  }
  const applyFiter = useCallback(() => {
    if (products.length > 0) {
      let productCopy = [...products];
      if (category.length > 0) {
        productCopy = products.filter((el) => category.includes(el.category));
      }
      if (subCategory.length > 0) {
        productCopy = productCopy.filter((el) =>
          subCategory.includes(el.subCategory)
        );
      }
      setFilter(productCopy);
    }
  }, [products, category, subCategory]);

  useEffect(() => {
    applyFiter();
  }, [category, subCategory, products, applyFiter]);

  const handleSort = (type: string) => {
    setSortType(type);
    if (!type || type === "relavent") {
      applyFiter();
      return;
    }
    
    let fpCopy = [...filter];
    switch (type) {
      case "low-high":
        fpCopy.sort((a, b) => a.price - b.price);
        setFilter(fpCopy);
        break;
      case "high-low":
        fpCopy.sort((a, b) => b.price - a.price);
        setFilter(fpCopy);
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-10 pt-12">
        <div className="min-w-60">
        <p className="my-2 text-xl flex items-center cursor-pointer gap-2">
          <img
            src={assets.dropdown_icon}
            alt=""
            className={`h-3 sm:hidden ${show ? "rotate-90" : ""}`}
            onClick={() => setShow(!show)}
          />
        </p>
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            show ? "" : "hidden"
          } `}
        >
          <p className="mb-2 text-sm font-medium ">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                type="checkbox"
                value={"Men"}
                name=""
                id=""
                onChange={(e) => cateogryFun(e)}
              />
              Men
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                value={"Women"}
                name=""
                id=""
                onChange={(e) => cateogryFun(e)}
              />
              Women
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                value={"Kids"}
                name=""
                id=""
                onChange={(e) => cateogryFun(e)}
              />
              Kids
            </p>
          </div>
        </div>
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            show ? "" : "hidden"
          } `}
        >
          <p className="mb-2 text-sm font-medium ">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                type="checkbox"
                value={"Topwear"}
                name=""
                id=""
                onChange={(e) => subCateogryFun(e)}
              />
              Topwear
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                value={"Bottomwear"}
                name=""
                id=""
                onChange={(e) => subCateogryFun(e)}
              />
              Bottomwear
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                value={"Winterwear"}
                name=""
                id=""
                onChange={(e) => subCateogryFun(e)}
              />
              Winterwear
            </p>
          </div>
        </div>
      </div>


      <div className="flex-1">
        <div className="text-center mb-6 mt-4">
          <Title text1={"All"} text2={"COLLECTIONS"} />
          <p className="text-gray-600 mt-2 text-sm">
            Browse our complete product collection
          </p>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-600">
            Showing {filter.length} products
          </p>
          <select
            name=""
            id=""
            value={sortType}
            className="border-2 border-gray-300 text-sm px-4 py-2 rounded-md focus:outline-none focus:border-gray-800"
            onChange={(e) => handleSort(e.target.value)}
          >
            <option value="relavent">Sort by :Relvant</option>
            <option value="low-high">Sort by :low to high</option>
            <option value="high-low">Sort by :high to low</option>{" "}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filter.map((el) => {
            return (
              <ProductItem
                name={el.name}
                price={el.price}
                image={el.image}
                key={el._id}
              />
            );
          })}
        </div>
        
        {filter.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
