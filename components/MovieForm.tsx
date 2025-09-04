
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface MovieFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  image: File | null;
  onImageChange: (file: File | null) => void;
  onSubmit: () => void;
  error: string | null;
  isLoading: boolean;
}

const MovieForm: React.FC<MovieFormProps> = ({
  prompt,
  setPrompt,
  image,
  onImageChange,
  onSubmit,
  error,
  isLoading,
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageChange(e.target.files[0]);
    } else {
      onImageChange(null);
    }
  };

  return (
    <div className="w-full animate-fade-in bg-brand-surface p-8 rounded-2xl shadow-2xl border border-white/10">
      <div className="space-y-6">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-brand-text-secondary mb-2">
            Describe your movie scene
          </label>
          <textarea
            id="prompt"
            rows={4}
            className="w-full bg-brand-bg border border-white/20 rounded-lg p-3 text-brand-text placeholder-brand-text-secondary focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
            placeholder="e.g., A neon hologram of a cat driving a futuristic car at top speed through a rain-slicked city."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <p className="mt-2 text-xs text-brand-text-secondary">
            For longer movies, describe a story with a beginning, middle, and end.
          </p>
        </div>

        <div>
          <label htmlFor="image-upload" className="block text-sm font-medium text-brand-text-secondary mb-2">
            Upload an inspirational image (optional)
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-white/20 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <svg className="mx-auto h-12 w-12 text-brand-text-secondary" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex text-sm text-brand-text-secondary">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-brand-bg rounded-md font-medium text-brand-primary hover:text-brand-secondary focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-brand-surface focus-within:ring-brand-primary">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-brand-text-secondary">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
          {image && (
            <div className="mt-4 text-sm text-brand-text-secondary">
              Selected file: <span className="font-medium text-brand-text">{image.name}</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-6 p-3 bg-red-900/50 text-red-300 border border-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="mt-8">
        <button
          onClick={onSubmit}
          disabled={isLoading || !prompt}
          className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-base font-medium rounded-xl text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-brand-primary disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300"
        >
          {isLoading ? <SpinnerIcon className="w-6 h-6 mr-3" /> : null}
          {isLoading ? 'Generating Your Masterpiece...' : 'Create Movie'}
        </button>
      </div>
    </div>
  );
};

export default MovieForm;
