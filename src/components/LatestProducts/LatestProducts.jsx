import React, { use } from 'react';
import LatestProduct from './LatestProduct';

const LatestProducts = ({ latestProductsPromise }) => {
    const latestProducts = use(latestProductsPromise);  
    // console.log(latestProducts);


    return (
        <div>
            <div> 
                <h1 className='text-2xl font font-semibold text-center pt-5'>Latest <span className='text-primary'>Products-</span></h1>

                <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 p-5'> 
                    {
                        latestProducts.map((product) => <LatestProduct key={product._id} product={product}></LatestProduct> )
                    }
                </div>
                
            </div>
        </div>
    );
};

export default LatestProducts;