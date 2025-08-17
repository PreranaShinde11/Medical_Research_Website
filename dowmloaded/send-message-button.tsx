import React, { useState } from 'react';

const SendMessageButton = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 200);
  };

  return (
    <div className="mx-8 my-4">
      <button
        type="submit"
        className={`
          w-full
          py-3
          px-6
          text-lg
          font-semibold
          rounded-lg
          transition-all
          duration-200
          transform
          ${isHovered ? 'scale-105' : 'scale-100'}
          ${isClicked ? 'scale-95' : ''}
          bg-gradient-to-r
          from-green-500
          to-green-600
          text-white
          hover:from-green-600
          hover:to-green-700
          active:from-green-700
          active:to-green-800
          shadow-lg
          hover:shadow-xl
          flex
          items-center
          justify-center
          gap-2
        `}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
      >
        <span className="tracking-wide">Send Message</span>
        <svg 
          className={`w-5 h-5 transition-transform duration-200 ${isHovered ? 'translate-x-1' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </button>
    </div>
  );
};

export default SendMessageButton;
