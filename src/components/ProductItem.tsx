import { useContext } from "react";
import { shop } from "../App";

interface ProductItemProps {
  name: string;
  price: number;
  image: string[];
}

const ProductItem: React.FC<ProductItemProps> = ({ name, price, image }) => {
  const context = useContext(shop);
  if (!context) {
    throw new Error("ProductItem must be used within a shop provider");
  }
  const { currency } = context;

  return (
    <div className="text-gray-700 cursor-pointer flex flex-col items-center ">
      <div>
        <img src={image[0]} alt="" />
      </div>
      <div>
        <h1 className="pt-3 pb-1 text-sm ">{name}</h1>
        <p className="text-sm font-medium">
          {currency}
          {price}
        </p>
      </div>
    </div>
  );
};

export default ProductItem;
