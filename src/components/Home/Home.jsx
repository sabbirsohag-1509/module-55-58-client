import React, { Suspense } from 'react';
import Banner from '../Banner/Banner';
import LatestProducts from '../LatestProducts/LatestProducts';
import Loader from '../Loader/Loader';

const latestProductsPromise = fetch(`http://localhost:3000/latestProducts`)
    .then(res => res.json());   

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Suspense fallback={<div><Loader></Loader></div>}>
                <LatestProducts latestProductsPromise={latestProductsPromise}></LatestProducts>
            </Suspense>
        </div>
    );
};

export default Home;