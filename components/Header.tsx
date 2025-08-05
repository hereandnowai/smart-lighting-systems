import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-secondary/80 backdrop-blur-sm sticky top-0 z-20 border-b border-primary/20">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" 
            alt="HERE AND NOW AI Logo" 
            className="h-10"
          />
        </div>
      </div>
    </header>
  );
};