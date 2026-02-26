import React, { useEffect, useState } from "react";
import Container from "../Components/Container";
import ProductCard from "../Components/ProductCard";
import {
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";

import MentalHealthIMG1 from "../assets/HomeIMG/Understanding-Medications-Video-Guides-For-Safer-Use.jpg";
import { Link } from "react-router";
import axios from "axios";

const DRUGSANDMEDICATION = () => {
  const [dRUGSANDMEDICATION, setDRUGSANDMEDICATION] = useState([]);

  useEffect(() => {
    axios
      .get(
        "http://localhost:5100/api/v1/api/category/single-category/drugs-and-medication",
      )
      .then((res) => {
        setDRUGSANDMEDICATION(res.data.data.subproduct);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  let DRUGSANDMEDICATIONProduct = [
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
    {
      id: 1,
      img: MentalHealthIMG1,
      title:
        "Riley Nixon: Biography, Wiki, Age, Height, Measurements, Career And Photos",
      category: "Celebrities",
      description:
        "who is Riley Nixon? Riley Nixon is a popular Canadian adult actress and adult model. She was born on February 13, 1995 in Brandon, Manitoba, Canada. Riley Nixon began her adult career in 2016 as an adult performer. She is",
    },
  ];
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const totalPages = Math.ceil(dRUGSANDMEDICATION.length / productsPerPage);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = dRUGSANDMEDICATION.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage]);
  const getPagination = () => {
    const pages = [];

    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 4) {
      pages.push(1, 2, 3, 4, 5, "...", totalPages);
    } else if (currentPage >= totalPages - 3) {
      pages.push(
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      );
    } else {
      pages.push(
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages,
      );
    }

    return pages;
  };
  return (
    <>
      <div className=" mb-20 mt-7">
        <Container>
          <div className=" flex items-center gap-1 mb-5">
            <Link to={"/"} className=" font-bold">
              Home
            </Link>
            <div className=" flex items-center">
              <MdKeyboardDoubleArrowRight />
              <h3 className=" font-medium">Drugs and Medication</h3>
            </div>
          </div>
          <h2 className=" text-4xl font-bold mb-6">Drugs and Medication</h2>
          <div className="">
            {currentProducts.map((item) => (
              <div key={item.id} className="mb-15">
                <ProductCard item={item} />
              </div>
            ))}

            <ul className="flex space-x-3 mt-10 items-center">
              {/* Prev Button */}
              <li
                onClick={() =>
                  currentPage > 1 && setCurrentPage(currentPage - 1)
                }
                className={`flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer font-bold ${
                  currentPage === 1
                    ? "bg-gray-200"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              >
                <MdKeyboardDoubleArrowLeft />
                Prev
              </li>

              {/* Page Numbers */}
              {getPagination().map((page, index) => (
                <li
                  key={`${page}-${index}`}
                  onClick={() => page !== "..." && setCurrentPage(page)}
                  className={`px-4 py-2 rounded-md font-medium ${
                    page === "..."
                      ? "cursor-default text-gray-500"
                      : currentPage === page
                        ? "bg-blue-600 text-white cursor-pointer"
                        : "text-gray-800 cursor-pointer"
                  }`}
                >
                  {page}
                </li>
              ))}

              {/* Next Button */}
              <li
                onClick={() =>
                  currentPage < totalPages && setCurrentPage(currentPage + 1)
                }
                className={`flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer font-bold ${
                  currentPage === totalPages
                    ? "bg-gray-200"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              >
                Next
                <MdKeyboardDoubleArrowRight />
              </li>
            </ul>
          </div>
        </Container>
      </div>
    </>
  );
};

export default DRUGSANDMEDICATION;
