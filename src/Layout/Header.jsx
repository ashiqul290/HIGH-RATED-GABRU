import React from "react";
import Container from "../Components/Container";
import logo from "../assets/logo.png";
import { FaSearch } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import { IoIosArrowDown } from "react-icons/io";
const Header = () => {
  let Navbar = [
    { name: "HOME", link: "" },
    {
      name: "HEALTH",
      link: "health",
      submenu: [
        { name: "MENTAL HEALTH", link: "mental-health" },
        { name: "SEXUAL HEALTH", link: "sexual-health" },
        { name: "WEIGHT LOSS", link: "weight-loss" },
        { name: "WEIGHT GAIN", link: "weight-gain" },
        { name: "DISEASE MANAGEMENT", link: "disease" },
        { name: "PRODUCT REVIEWS", link: "reviews" },
      ],
      dropicon: "IoIosArrowDown",
    },
    { name: "NUTRITION", link: "nutrition" },
    { name: "BEAUTY", link: "beuty" },
    { name: "DRUGS AND MEDICATION", link: "drugs-and-medication" },
    { name: "CELEBRITIES", link: "celebrities" },
  ];
  return (
    <>
      <div className="py-3 border-b border-gray-200">
        <Container>
          <div className="">
            <div className=" flex justify-between items-center ">
              <img src={logo} alt="logo" />
              <div className=" flex items-center">
                <input
                  type="text"
                  className=" border px-2 py-2 w-100 border-gray-300 outline-none font-medium"
                  placeholder="Search....."
                />
                <button className=" border py-2 px-2 border-gray-300 cursor-pointer">
                  <FaSearch className=" text-2xl text-gray-600" />
                </button>
              </div>
            </div>
            <div className=" flex justify-end mt-5">
              <ul className="flex gap-6">
                {Navbar.map((item, index) => (
                  <li key={index} className="relative group ">
                    {/* Main Menu */}
                    <NavLink
                      to={`/${item.link}`}
                      className={({ isActive }) =>
                        `text-xl font-bold flex items-center gap-1 ${
                          isActive ? "text-blue-600" : "text-gray-800"
                        }`
                      }
                    >
                      {item.name}
                      {item.dropicon && <IoIosArrowDown />}
                    </NavLink>
                    {/* Dropdown */}
                    {item.submenu && (
                      <ul className="absolute left-0 top-full mt-2 w-72 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        {item.submenu.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            <NavLink
                              to={`/${item.link}/${subItem.link}`}
                              className={({ isActive }) =>
                                `text-xl font-bold flex items-center gap-1 ${
                                  isActive ? "text-blue-600" : "text-gray-800"
                                } p-4 hover:text-blue-500`
                              }
                            >
                              {subItem.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Header;
