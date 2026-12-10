import React from 'react';

interface PaperClipProps {
  color?: string;
  className?: string;
}

export const PaperClip: React.FC<PaperClipProps> = ({
  color = '#F47750',
  className = 'w-8 h-14',
}) => (
  <svg
    viewBox="0 0 36 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none drop-shadow-sm ${className}`}
    aria-hidden="true"
  >
    <path
      d="M12 18V48C12 53.5 16.5 58 22 58C27.5 58 32 53.5 32 48V15C32 8.4 26.6 3 20 3C13.4 3 8 8.4 8 15V46C8 50.4 11.6 54 16 54C20.4 54 24 50.4 24 46V18"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);
