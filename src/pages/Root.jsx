import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

import AOS from 'aos';
import 'aos/dist/aos.css';

const Root = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,     // Animation duration in ms
            once: true,         // Whether animation should happen only once
            offset: 100,        // Trigger animation a bit earlier/later
        });
    }, []);

    return (
        <div className='w-11/12 mx-auto'>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Root;
