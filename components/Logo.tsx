import React from 'react';

const Logo: React.FC = () => (
  <div className="flex items-center space-x-3">
    <svg
      viewBox="0 0 160 160"
      className="h-10 w-10"
      aria-label="Appliance Warehouse Logo Icon"
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#25a2e8" />
          <stop offset="100%" stopColor="#1e81b8" />
        </linearGradient>
      </defs>
      <g transform="translate(80, 80)">
        {/* Swirls */}
        <path
          d="M 0 -70 A 70 70 0 1 1 -60.62 35"
          stroke="url(#logo-gradient)"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 0 70 A 70 70 0 1 1 60.62 -35"
          stroke="url(#logo-gradient)"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      {/* Washing Machine */}
      <g transform="translate(80, 80)">
        <rect x="-40" y="-40" width="80" height="80" rx="8" fill="#374151" />
        <rect x="-35" y="-35" width="22" height="12" rx="3" fill="#E5E7EB" />
        <circle cx="5" cy="-29" r="4" fill="#E5E7EB" />
        <circle cx="17" cy="-29" r="4" fill="#E5E7EB" />
        <circle cx="29" cy="-29" r="4" fill="#E5E7EB" />
        <circle cx="0" cy="12" r="25" fill="#4B5563" />
        <circle cx="0" cy="12" r="18" fill="#1F2937" />
        <rect x="25" y="8" width="5" height="8" fill="#374151" />
      </g>
    </svg>
    <span className="text-xl font-bold text-gray-800 uppercase tracking-wider" style={{ fontFamily: "'Roboto Slab', serif" }}>
        Appliance Warehouse
    </span>
  </div>
);

export default Logo;
