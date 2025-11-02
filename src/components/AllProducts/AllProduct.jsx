import React from 'react';
import { Link } from 'react-router';

const AllProduct = ({ product }) => {
    
const { title, price_min, price_max, image, usage,_id } = product;

    return (
        <div className="card w-72 bg-base-100 shadow-xl border border-gray-200 rounded-lg overflow-hidden">
      
      {/* Product Image */}
      <figure className="aspect-[4/3] w-full bg-gray-300 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </figure>

      {/* Card Body - Content Area */}
      <div className="card-body p-4">
        <h2 className="text-lg font-semibold text-gray-800 leading-snug">
          {title} 
          <span className="font-normal">&nbsp;- [ {usage} ]</span>
        </h2>
        
        {/* Price Range */}
        <p className="text-xl font-medium text-[#5b21b6]">
          {`$${price_min} - $${price_max}`}
        </p>

        {/* View Details Button */}
        <div className="card-actions justify-center mt-2">
          <Link to={`/productsDetails/${_id}`}
            className="btn btn-outline btn-wide"
            style={{
              borderColor: '#9333ea',
              color: '#9333ea',
              backgroundColor: 'white',
            }}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
    );
};

export default AllProduct;