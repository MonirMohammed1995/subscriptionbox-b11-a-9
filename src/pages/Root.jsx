import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

import AOS from 'aos';
import 'aos/dist/aos.css';
import { Helmet } from 'react-helmet';

const Root = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,     // Animation duration in ms
            once: true,         // Whether animation should happen only once
            offset: 100,        // Trigger animation a bit earlier/later
        });
    }, []);

    return (
        <>
        <Helmet>
            <title>Home Page</title>
        </Helmet>
        <div className='w-11/12 mx-auto'>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
        </>
    );
};

export default Root;
