import React from 'react';

interface ArogyaMitraLogoProps {
  className?: string;
}

const ArogyaMitraLogo: React.FC<ArogyaMitraLogoProps> = ({ className = "h-8 w-8" }) => (
    <svg 
        className={className}
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Arogya Mitra Logo"
    >
        <defs>
            <linearGradient id="logoGradient" x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2DD4BF" />
                <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#logoGradient)"/>
        <path 
            d="M50 80C50 80 50 70.5 50 63C50 55.5 45 52.5 45 52.5M50 80C50 80 50 70.5 50 63C50 55.5 55 52.5 55 52.5M45 52.5S41.5 50 41.5 46.5C41.5 43 45 40 45 40M55 52.5S58.5 50 58.5 46.5C58.5 43 55 40 55 40M45 40L50 35L55 40M50 35V20M50 20C48 20 47.5 22.5 47.5 24C47.5 25.5 48.5 26.5 50 26.5C51.5 26.5 52.5 25.5 52.5 24C52.5 22.5 52 20 50 20ZM35 45H32.5C31.1193 45 30 43.8807 30 42.5C30 41.1193 31.1193 40 32.5 40H35M35 45C35 49 39 50 39 50L41.5 46.5M35 45V42M65 45H67.5C68.8807 45 70 43.8807 70 42.5C70 41.1193 68.8807 40 67.5 40H65M65 45C65 49 61 50 61 50L58.5 46.5M65 45V42M37 38V35H39V38H37ZM33 38V35H35V38H33ZM41 38V35H43V38H41ZM63 38V35H65V38H63ZM67 38V35H69V38H67ZM57 38V35H59V38H57Z"
            stroke="white" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
    </svg>
);

export default ArogyaMitraLogo;