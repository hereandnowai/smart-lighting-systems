import React, { useState } from 'react';
import { SparklesIcon, LoadingIcon } from './icons';

interface AIPromptProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
  selectedRoomName: string;
}

export const AIPrompt: React.FC<AIPromptProps> = ({ onSubmit, isLoading, selectedRoomName }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onSubmit(prompt);
    setPrompt('');
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-2xl shadow-gray-950/50">
      <div className="flex items-center gap-3 mb-3">
        <SparklesIcon className="w-6 h-6 text-primary"/>
        <h2 className="text-xl font-semibold text-gray-200">AI Lighting Assistant</h2>
      </div>
      <p className="text-gray-400 mb-4">
        Tell the AI what you want to do in the <span className="font-bold text-primary">{selectedRoomName}</span>.
        Try "movie night", "focus on work", or "make it cozy for reading".
      </p>
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={`e.g., I'm reading a book...`}
          className="flex-grow bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="flex items-center justify-center bg-primary hover:bg-yellow-300 disabled:bg-primary/50 disabled:cursor-not-allowed text-secondary font-semibold rounded-lg px-6 py-2.5 transition-all duration-300"
          disabled={isLoading || !prompt.trim()}
        >
          {isLoading ? (
            <>
              <LoadingIcon className="animate-spin w-5 h-5 mr-2" />
              <span>Optimizing...</span>
            </>
          ) : (
            <span>Apply</span>
          )}
        </button>
      </form>
    </div>
  );
};