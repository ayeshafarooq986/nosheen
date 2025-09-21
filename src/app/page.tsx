import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to NewsSite</h1>
      <p className="mb-6">Stay updated with the latest news, blogs, and insights.</p>

      {/* Home Image */}
      <img
        src="/img.jpeg"
        alt="News Banner"
        className="mx-auto rounded-lg shadow-lg w-64 h-40 object-cover"
      />
    </div>
  );
};

export default HomePage;
