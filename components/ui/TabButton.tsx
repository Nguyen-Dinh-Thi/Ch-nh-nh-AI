
import React from 'react';

interface TabButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, label, isActive, onClick }) => {
  const baseClasses = "flex-grow sm:flex-grow-0 flex items-center justify-center px-6 py-3 font-bold text-[11px] uppercase tracking-widest rounded-xl transition-all duration-500 ease-in-out focus:outline-none";
  const activeClasses = "bg-white text-black shadow-[0_10px_30px_rgba(255,255,255,0.15)] translate-y-[-2px]";
  const inactiveClasses = "text-gray-500 hover:text-gray-300 hover:bg-white/5";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

export default TabButton;
