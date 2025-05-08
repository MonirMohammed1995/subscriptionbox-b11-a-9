import React from 'react';
import { Link } from 'react-router';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white text-gray-800 px-4 text-center">
      <img src="https://i.postimg.cc/rsgqm8Z6/istockphoto-1404059706-612x612.jpg" alt="404 Not Found" className="w-full max-w-md mb-8" />
      <h1 className="text-4xl font-bold mb-4">Oops! Page not found.</h1>
      <p className="text-lg mb-6">
        The page you're looking for doesn’t exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg">
        Back to Homepage
      </Link>
    </div>
    );
};

export default NotFound;