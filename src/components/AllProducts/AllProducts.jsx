import React, { use } from 'react';
import AllProduct from './AllProduct';


const allProductsPromise = fetch(`http://localhost:3000/products`)
    .then(res => res.json());

const AllProducts = () => {
    const allProducts = use(allProductsPromise);   
    
    return (
             <div>
            <div> 
                <h1 className='text-2xl font font-semibold text-center pt-5'>All <span className='text-primary'>Products-</span></h1>

                <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 p-5'> 
                    {
                        allProducts.map ((product) =>  <AllProduct key={product._id} product={product}></AllProduct>)
                    }
                </div>
                
            </div>
        </div>
    );
};

export default AllProducts;