import React, { useEffect, useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { NavLink } from "react-router";

const Subscriptions = () => {
  const [subscriptionBoxes, setSubscriptionBoxes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("subscribeData.json")
      .then((res) => res.json())
      .then((data) => {
        setSubscriptionBoxes(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch subscriptions:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div data-aos="fade-left" className="px-4 py-12 sm:px-6 lg:px-20 bg-white min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
        Subscription Services
      </h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {subscriptionBoxes.map((box) => (
            <div
              key={box.id}
              className="bg-gray-100 rounded-xl shadow hover:shadow-lg transition duration-300 overflow-hidden"
            >
              <img
                src={box.thumbnail}
                alt={box.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2">{box.name}</h3>
                <p className="text-sm text-gray-600 mb-1">
                  Category: <span className="font-medium">{box.tech_category}</span>
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  Frequency: <span className="font-medium">{box.frequency}</span>
                </p>
                <div className="text-sm text-gray-600 mb-4 flex justify-between items-center">
                  <p>
                    Price: <span className="font-semibold">${box.price.toFixed(2)}</span>
                  </p>
                  <p className="flex gap-2">
                    Reviews: <span className="font-semibold flex gap-1 items-center"><FaRegEye />{box.number_of_reviews}</span>
                  </p>
                </div>
                <NavLink to={`/subscriptionDetails/${box.id}`}>
                  <button className="w-full bg-blue-500 text-white py-2 rounded-4xl cursor-pointer font-medium hover:bg-blue-700 transition">
                    View More
                  </button>
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Subscriptions;
