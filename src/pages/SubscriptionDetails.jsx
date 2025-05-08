import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2

const SubscriptionDetails = () => {
  const { id } = useParams();
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/subscribeData.json")
      .then((res) => res.json())
      .then((data) => {
        const selected = data.find((item) => item.id === parseInt(id));
        setSubscription(selected);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching subscription:", error);
        setLoading(false);
      });
  }, [id]);

  const handleSubscribe = () => {
    Swal.fire({
      title: "Subscribed!",
      text: `You have subscribed to ${subscription.name}.`,
      icon: "success",
      confirmButtonText: "OK",
    });
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!subscription) return <p className="text-center mt-10">Subscription not found.</p>;

  return (
    <>
    <Helmet>
    <title>Subscription Details</title>
    </Helmet>
    <div className="max-w-6xl mx-auto py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white shadow-lg rounded-xl p-6">
        {/* Left: Image */}
        <div>
          <img
            src={subscription.banner}
            alt={subscription.name}
            className="rounded-lg object-cover shadow-md"
          />
        </div>

        {/* Right: Content */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-cyan-400">{subscription.name}</h2>
          <p className="text-gray-700">{subscription.description}</p>
          <p>
            <strong>Category:</strong> {subscription.tech_category}
          </p>
          <p>
            <strong>Frequency:</strong> {subscription.frequency}
          </p>
          <p>
            <strong>Price:</strong>{" "}
            <span className="text-lg font-semibold text-green-600">${subscription.price.toFixed(2)}</span>
          </p>
          <div>
            <strong>Features:</strong>
            <ul className="list-disc list-inside text-gray-600 mt-1">
              {subscription.features.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <strong>Subscription Benefits:</strong>
            <ul className="list-disc list-inside text-gray-600 mt-1">
              {subscription.subscription_benefits.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <button
            onClick={handleSubscribe}
            className="mt-4 bg-cyan-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition"
          >
            Subscribe Now
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default SubscriptionDetails;