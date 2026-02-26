import React from "react";
import { Link } from "react-router";
import Img1 from "../assets/HomeIMG/Riley-Nixon-Biography-Wiki-Age-Height-Measurements-Career-And-Photos.jpg";

const ProductCard = ({ item }) => {
  return (
    <>
      <div className=" flex justify-between items-center gap-8">
        <Link to={``} className="w-150 h-50">
          <img src={item.image} alt="img" className=" h-full w-full" />
        </Link>
        <div className=" w-full">
          <Link to={""}>
            <h2 className=" text-2xl font-bold hover:text-gray-900">
              {item.title}
            </h2>
          </Link>
          <Link to={``}>
            <button className=" text-xl font-medium text-blue-600 cursor-pointer my-5">
              {item.category.name}
            </button>
          </Link>
          <p className=" text-xl font-medium text-gray-800">
            {item.description && item.description}
            Magnolia: Benefits, Uses, Caution, And How To Make Magnolia Flower
            Tea Magnolia: Benefits, Uses, Caution, And How To Make Magnolia
            Flower Tea Magnolia: Benefits, Uses, Caution, And How To Make
            Magnolia Flower Tea …{" "}
            <Link
              className=" text-xl font-bold text-blue-600 cursor-pointer"
              to={``}
            >
              Read More »
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
