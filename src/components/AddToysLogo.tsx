import React from "react";

export default function AddToysLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 1024 1024" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Rounded Square */}
      <rect x="0" y="0" width="1024" height="1024" rx="160" fill="#4D4D4D" />
      
      {/* Rainbow Bar Container */}
      <g transform="translate(112, 160)">
        <rect x="0" y="0" width="800" height="460" rx="60" fill="none" />
        <clipPath id="rainbowClip">
          <rect x="0" y="0" width="800" height="460" rx="60" />
        </clipPath>
        <g clipPath="url(#rainbowClip)">
          <rect x="0" y="0" width="100" height="460" fill="#E51C23" />
          <rect x="100" y="0" width="100" height="460" fill="#FF9800" />
          <rect x="200" y="0" width="100" height="460" fill="#FFEB3B" />
          <rect x="300" y="0" width="100" height="460" fill="#8BC34A" />
          <rect x="400" y="0" width="100" height="460" fill="#4CAF50" />
          <rect x="500" y="0" width="100" height="460" fill="#2196F3" />
          <rect x="600" y="0" width="100" height="460" fill="#3F51B5" />
          <rect x="700" y="0" width="100" height="460" fill="#9C27B0" />
        </g>
      </g>
      
      {/* Text "AddToys" */}
      <text 
        x="512" 
        y="820" 
        fontFamily="Arial, sans-serif" 
        fontSize="180" 
        fontWeight="bold" 
        fill="white" 
        textAnchor="middle"
      >
        AddToys
      </text>
    </svg>
  );
}
