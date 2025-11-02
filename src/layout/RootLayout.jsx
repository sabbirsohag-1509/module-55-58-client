import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Banner from '../components/Banner/Banner';

const RootLayout = () => {
    return (
        <div>
            <nav> 
                <Navbar></Navbar>
            </nav>
            <section className='max-w-6xl mx-auto'> 
                <Outlet></Outlet>
            </section>
        </div>
    );
};

export default RootLayout;