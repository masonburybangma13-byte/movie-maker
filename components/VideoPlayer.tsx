
import React from 'react';

interface VideoPlayerProps {
  videoUrl: string;
  onReset: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, onReset }) => {
  return (
    <div className="w-full animate-fade-in flex flex-col items-center">
      <h2 className="text-3xl font-bold text-center mb-6">Your Movie is Ready!</h2>
      <div className="w-full max-w-3xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10">
        <video src={videoUrl} controls autoPlay loop className="w-full h-full object-contain">
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <a
          href={videoUrl}
          download="ai-movie.mp4"
          className="px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-brand-secondary hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg focus:ring-brand-secondary transition-colors duration-300"
        >
          Download Movie
        </a>
        <button
          onClick={onReset}
          className="px-6 py-3 border border-brand-primary text-base font-medium rounded-xl text-brand-primary bg-transparent hover:bg-brand-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg focus:ring-brand-primary transition-colors duration-300"
        >
          Create Another masterpiece
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
