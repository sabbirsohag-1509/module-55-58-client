import React from "react";
import { NavLink } from "react-router";
import bgLeft from "../../assets/bg-hero-left.png";
import bgRight from "../../assets/bg-hero-right.png";

const Banner = () => {
  return (
    <div className="relative bg-gradient-to-tl from-[#E0F8F5] to-[#FFE6FD] p-10 text-center rounded-lg overflow-hidden">
      {/* Left Background Image */}
      <img
        src={bgLeft}
        alt=""
        className="absolute top-0 left-0 w-40 opacity-50 pointer-events-none"
      />
      {/* Right Background Image */}
      <img
        src={bgRight}
        alt=""
        className="absolute top-0 right-0 w-40 opacity-50 pointer-events-none"
      />

      <div className="relative space-y-5 z-10">
        <h1 className="text-5xl font-bold ">
          Deal Your <span className="text-primary">Products</span> <br />
          In a <span className="text-primary">Smart</span> Way!
        </h1>
        <p className="text-sm font-semibold text-gray-600">
          SmartDeals helps you sell, resell, and shop from trusted local sellers
          — all in one place!
        </p>

        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search" />
        </label>

        <div>
          <NavLink
            to="/allProducts"
            className="btn btn-primary mt-5 px-4 py-2 text-sm font-semibold"
          >
            Watch All Products
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Banner;
