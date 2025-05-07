import React from 'react';
import Slider from '../components/Slider';
import ServiceCard from '../components/Subscriptions';
import Services from '../components/Services';

const Home = () => {
    return (
        <div>
            <Slider></Slider>
            <Services></Services>
            <ServiceCard></ServiceCard>
        </div>
    );
};

export default Home;