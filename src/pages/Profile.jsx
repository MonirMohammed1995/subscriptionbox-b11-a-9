import React, { use } from 'react';
import { Helmet } from 'react-helmet';
import { AuthContext } from '../provider/AuthProvider';
import defaultUserIcon from '../assets/user.png';

const Profile = () => {
  const { user } = use(AuthContext);

  return (
    <>
      <Helmet>
        <title>Profile</title>
      </Helmet>
      <div className="min-h-screen bg-gray-100 py-10 px-4 flex justify-center items-center">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md text-center">
          <img
            src={user?.photoURL || defaultUserIcon}
            alt="User"
            className="w-24 h-24 rounded-full mx-auto border-4 border-blue-500 mb-4"
          />
          <h2 className="text-2xl font-bold text-blue-600 mb-1">{user?.displayName || "N/A"}</h2>
          <p className="text-gray-600 mb-4">{user?.email || "No email found"}</p>

          <div className="text-left text-gray-700 space-y-2">
            <p><strong>Phone:</strong> {user?.phoneNumber || "Not provided"}</p>
            <p><strong>Account Created:</strong> {"Static Placeholder"}</p>
            <p><strong>Subscription:</strong> {"Free Tier"}</p>
            <p><strong>Bio:</strong> Enthusiastic tech lover exploring subscription services.</p>
          </div>

          <button
            className="mt-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </>
  );
};

export default Profile;
