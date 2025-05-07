import React, { useState } from 'react';
import {
  FaCode,
  FaPaintBrush,
  FaMobileAlt,
  FaShoppingCart,
  FaFacebookF,
  FaDog,
  FaHome,
  FaLeaf,
} from 'react-icons/fa';

const services = [
  {
    icon: <FaCode className="text-4xl text-blue-600" />,
    title: 'Web Development',
    description: 'Custom websites with clean, scalable code and responsive design.',
  },
  {
    icon: <FaPaintBrush className="text-4xl text-pink-500" />,
    title: 'UI/UX Design',
    description: 'Beautiful and user-centered designs for modern digital products.',
  },
  {
    icon: <FaMobileAlt className="text-4xl text-green-500" />,
    title: 'Mobile Apps',
    description: 'Cross-platform mobile applications with great performance.',
  },
  {
    icon: <FaShoppingCart className="text-4xl text-orange-500" />,
    title: 'Subscription Buying',
    description: 'Easy and secure subscription purchases for various digital services.',
  },
  {
    icon: <FaFacebookF className="text-4xl text-blue-700" />,
    title: 'Facebook Boost',
    description: 'Reach your audience with effective Facebook ads and boosting services.',
  },
  {
    icon: <FaDog className="text-4xl text-amber-600" />,
    title: 'Cute Animal Sell',
    description: 'Find adorable pets and animals ready for a loving new home.',
  },
  {
    icon: <FaHome className="text-4xl text-gray-700" />,
    title: 'Smart Home Design',
    description: 'Modern smart home planning with energy-efficient, tech-integrated designs.',
  },
  {
    icon: <FaLeaf className="text-4xl text-green-700" />,
    title: 'Maintain Ecosystem with Smart Home',
    description: 'Integrate eco-friendly systems to balance technology and nature in your living space.',
  },
];

const Services = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedServices = showAll ? services : services.slice(0, 3);

  return (
    <div data-aos="zoom-in" id='services' className="px-4 py-10 sm:px-6 lg:px-20 bg-gray-50 min-h-screen">
      <h2 className="text-3xl sm:text-4xl text-center mb-12 font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
        Our Main Services
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {displayedServices.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center"
          >
            <div className="flex justify-center mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm">{service.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-full transition"
        >
          {showAll ? 'Show Less' : 'Show All'}
        </button>
      </div>
    </div>
  );
};

export default Services;
