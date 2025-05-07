import React from 'react';
import Slider from '../components/Slider';
import ServiceCard from '../components/Subscriptions';
import Services from '../components/Services';
import SubscriptionPackages from '../components/SubscriptionPackages';

const Home = () => {
    return (
        <div>
            <Slider></Slider>
            <Services></Services>
            <ServiceCard></ServiceCard>
            <SubscriptionPackages></SubscriptionPackages>
        </div>
    );
};

export default Home;