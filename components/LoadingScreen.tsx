
import React, { useState, useEffect } from 'react';
import { MOVIE_QUOTES } from '../constants';
import { SpinnerIcon } from './icons/SpinnerIcon';

const LoadingScreen: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prevIndex) => (prevIndex + 1) % MOVIE_QUOTES.length);
    }, 5000); // Change quote every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full animate-fade-in flex flex-col items-center justify-center text-center p-8 bg-brand-surface rounded-2xl shadow-2xl border border-white/10">
      <SpinnerIcon className="w-12 h-12 text-brand-primary mb-6" />
      <h2 className="text-2xl font-semibold text-brand-text">The magic is happening...</h2>
      <p className="text-brand-text-secondary mt-2 max-w-md">
        Video generation can take several minutes. Please stay on this page. Grab some popcorn while our AI director works on your film!
      </p>
      <div className="mt-10 h-20 w-full max-w-2xl flex items-center justify-center">
        <p className="text-lg italic text-brand-text animate-fade-in" key={quoteIndex}>
          "{MOVIE_QUOTES[quoteIndex]}"
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
