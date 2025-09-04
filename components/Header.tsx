
import React from 'react';
import { VideoIcon } from './icons/VideoIcon';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-4xl text-center">
      <div className="flex items-center justify-center gap-4">
        <VideoIcon className="w-12 h-12 text-brand-primary" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-brand-primary to-brand-secondary text-transparent bg-clip-text">
          AI Movie Maker
        </h1>
      </div>
      <p className="mt-4 text-lg text-brand-text-secondary">
        Turn your ideas into cinematic reality.
      </p>
    </header>
  );
};

export default Header;
