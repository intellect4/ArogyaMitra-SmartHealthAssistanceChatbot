import React from 'react';

interface BotIconProps {
  className?: string;
}

const BotIcon: React.FC<BotIconProps> = ({ className = "h-6 w-6 text-white" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M8 16l-1.447 .724a1 1 0 0 0 -.553 .894v2.382h12v-2.382a1 1 0 0 0 -.553 -.894l-1.447 -.724" />
    <path d="M12 4m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
    <path d="M12 8l0 4" />
    <path d="M11 10h2" />
    <path d="M10 16h4" />
  </svg>
);

export default BotIcon;