import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About NewsSite</h1>
      <p className="mb-4">
        NewsSite brings you the latest news articles, trending blogs, and deep insights
        from around the world. Stay informed and inspired every day.
      </p>

      {/* About Image */}
      <img
        src="/imag.avif"
        alt="About NewsSite"
        className="mx-auto rounded-lg shadow-md w-40 h-40 object-cover"
      />
    </div>
  );
};

export default AboutPage;
