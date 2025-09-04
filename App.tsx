
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import MovieForm from './components/MovieForm';
import LoadingScreen from './components/LoadingScreen';
import VideoPlayer from './components/VideoPlayer';
import { generateMovie } from './services/geminiService';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [image, setImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (file: File | null) => {
    setImage(file);
  };

  const handleGenerateMovie = useCallback(async () => {
    if (!prompt) {
      setError('Please enter a prompt for your movie.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setVideoUrl(null);

    try {
      const url = await generateMovie(prompt, image);
      setVideoUrl(url);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred during movie generation.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, image]);

  const handleReset = () => {
    setPrompt('');
    setImage(null);
    setVideoUrl(null);
    setError(null);
    setIsLoading(false);
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingScreen />;
    }
    if (videoUrl) {
      return <VideoPlayer videoUrl={videoUrl} onReset={handleReset} />;
    }
    return (
      <MovieForm
        prompt={prompt}
        setPrompt={setPrompt}
        image={image}
        onImageChange={handleImageChange}
        onSubmit={handleGenerateMovie}
        error={error}
        isLoading={isLoading}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <Header />
      <main className="w-full max-w-4xl mt-8 flex-grow flex flex-col items-center justify-center">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-brand-text-secondary text-sm">
        <p>Powered by Gemini. For entertainment purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
