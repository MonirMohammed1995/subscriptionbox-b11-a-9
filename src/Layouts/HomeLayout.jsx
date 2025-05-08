import React from 'react';
import Slider from '../components/Slider';
import Services from '../components/Services';
import Subscriptions from '../components/Subscriptions';
import SubscriptionPackages from '../components/SubscriptionPackages';

const HomeLayout = () => {
    return (
        <div  className='spinner-container'>
            <Slider></Slider>
            <Services></Services>
            <Subscriptions></Subscriptions>
            <SubscriptionPackages></SubscriptionPackages>
        </div>
    );
};

export default HomeLayout;