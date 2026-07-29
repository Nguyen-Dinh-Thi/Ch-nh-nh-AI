
import React from 'react';

interface CookButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading: boolean;
  children: React.ReactNode;
}

const CookButton: React.FC<CookButtonProps> = ({ isLoading, children, ...props }) => {
  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`relative w-full overflow-hidden flex justify-center items-center px-8 py-4 text-sm font-black uppercase tracking-[0.2em] rounded-xl text-black bg-white transition-all duration-300 active:scale-95 disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed group shadow-2xl`}
    >
      {!isLoading && (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-accent-purple via-accent-pink to-accent-gold opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
      )}
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          HỆ THỐNG ĐANG COOK...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default CookButton;
