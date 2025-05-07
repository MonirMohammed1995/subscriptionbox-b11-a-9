import React from "react";
import Swal from "sweetalert2";

const SubscriptionPackages = () => {
  const plans = [
    {
      title: "Basic",
      price: 19.99,
      description: "Great for individuals just starting out.",
      features: ["1 User", "Access to Basic Content", "Monthly Updates"],
      color: "blue",
    },
    {
      title: "Standard",
      price: 49.99,
      description: "Perfect for small teams or growing users.",
      features: ["5 Users", "All Content Access", "Priority Support"],
      color: "emerald",
      recommended: true,
    },
    {
      title: "Premium",
      price: 99.99,
      description: "Best for large teams and enterprises.",
      features: ["Unlimited Users", "Dedicated Manager", "24/7 Premium Support"],
      color: "purple",
    },
  ];

  const handleSubscribe = (planTitle) => {
    Swal.fire({
      title: "Subscribed!",
      text: `You have successfully subscribed to the ${planTitle} plan.`,
      icon: "success",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "Awesome!",
    });
  };

  // Mapping Tailwind-safe color styles manually
  const colorClasses = {
    blue: {
      border: "border-blue-500",
      bg: "bg-blue-500",
      hover: "hover:bg-blue-600",
    },
    emerald: {
      border: "border-emerald-500",
      bg: "bg-emerald-500",
      hover: "hover:bg-emerald-600",
    },
    purple: {
      border: "border-purple-500",
      bg: "bg-purple-500",
      hover: "hover:bg-purple-600",
    },
  };

  return (
    <div data-aos="zoom-out" id="packages" className="bg-gradient-to-b from-white to-gray-100 py-16 px-4 md:px-10 lg:px-20">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Flexible Plans for Every Need</h2>
        <p className="text-gray-500 text-lg">Choose a plan that works best for you or your team.</p>
      </div>

      <div className="grid gap-10 md:grid-cols-3 max-w-7xl mx-auto">
        {plans.map((plan, index) => {
          const color = colorClasses[plan.color];
          return (
            <div
              key={index}
              className={`relative rounded-3xl border-t-8 ${color.border} bg-white shadow-xl hover:shadow-2xl transition-transform transform hover:-translate-y-2 p-8 flex flex-col ${
                plan.recommended ? "scale-105 border-b-4 border-double" : ""
              }`}
            >
              {plan.recommended && (
                <span className="absolute top-0 right-0 bg-gradient-to-r from-emerald-400 to-green-500 text-white text-xs font-semibold px-4 py-1 rounded-bl-2xl rounded-tr-2xl">
                  Recommended
                </span>
              )}
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.title}</h3>
              <p className="text-gray-500 mb-6">{plan.description}</p>
              <div className="text-4xl font-extrabold text-gray-900 mb-4">${plan.price}<span className="text-sm text-gray-600">/mo</span></div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-gray-700 flex items-center gap-2">
                    ✅ {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSubscribe(plan.title)}
                className={`mt-auto py-3 px-6 w-full ${color.bg} ${color.hover} text-white font-semibold rounded-full transition duration-300`}
              >
                Subscribe Now
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SubscriptionPackages;
