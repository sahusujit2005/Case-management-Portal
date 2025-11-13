import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 text-center">
      <div>
        <h2 className="text-4xl font-bold">404 - Page Not Found</h2>
        <p className="mt-4">The page you are looking for does not exist.</p>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">
          Go Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
