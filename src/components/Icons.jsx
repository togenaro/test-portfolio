import React from 'react';

export function GithubIcon({ size = 20, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ size = 20, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/* Official Brand Logos */
export function DotNetIcon({ size = 28, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect width="128" height="128" rx="20" fill="#512BD4"/>
      <path d="M28 86V74.4H34.2C36.1 74.4 37.6 74.9 38.7 75.9C39.8 76.9 40.4 78.3 40.4 80.1C40.4 81.9 39.8 83.3 38.7 84.3C37.6 85.3 36.1 85.8 34.2 85.8H28V86ZM21.8 92H34.2C38.2 92 41.3 90.9 43.6 88.7C45.9 86.5 47.1 83.6 47.1 80.1C47.1 76.6 45.9 73.7 43.6 71.5C41.3 69.3 38.2 68.2 34.2 68.2H21.8V92ZM53.1 92V86H72.5V80H53.1V74.2H73.7V68.2H46.6V92H53.1ZM86.4 92V74.4H94.3V68.2H72V74.4H79.9V92H86.4Z" fill="white"/>
      <circle cx="102" cy="90" r="4" fill="white"/>
    </svg>
  );
}

export function CSharpIcon({ size = 28, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M64 6L114 34.8V93.2L64 122L14 93.2V34.8L64 6Z" fill="#9B4F96"/>
      <path d="M64 6L114 34.8V93.2L64 122V6Z" fill="#68217A" opacity="0.3"/>
      <path d="M56 42C44 42 36 50 36 64C36 78 44 86 56 86C64 86 70 82 74 76L65 70C63 74 59 76 56 76C49 76 45 71 45 64C45 57 49 52 56 52C59 52 63 54 65 58L74 52C70 46 64 42 56 42Z" fill="white"/>
      <path d="M78 48L72 80H80L86 48H78ZM90 48L84 80H92L98 48H90ZM70 58L68 66H98L100 58H70ZM66 70L64 78H94L96 70H66Z" fill="white"/>
    </svg>
  );
}

export function ReactIcon({ size = 48, ...props }) {
  return (
    <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="0" cy="0" r="2.05" fill="var(--text-primary)"/>
      <g stroke="var(--text-primary)" strokeWidth="1.1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  );
}

export function NextjsIcon({ size = 28, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="64" cy="64" r="64" fill="#000000"/>
      <path d="M101.4 106.6L48.2 38H38V90H47.4V50.6L93.8 110.2C96.5 109.1 99.1 107.9 101.4 106.6Z" fill="url(#next_grad_ic)"/>
      <path d="M80 38H89.4V90H80V38Z" fill="#FFFFFF"/>
      <defs>
        <linearGradient id="next_grad_ic" x1="72" y1="64" x2="102" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF"/>
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SqlServerIcon({ size = 28, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <ellipse cx="16" cy="8" rx="12" ry="4" fill="#CC292B"/>
      <path d="M4 8v8c0 2.21 5.37 4 12 4s12-1.79 12-4V8" stroke="#CC292B" strokeWidth="2.5" fill="none"/>
      <path d="M4 16v8c0 2.21 5.37 4 12 4s12-1.79 12-4v-8" stroke="#CC292B" strokeWidth="2.5" fill="none"/>
      <ellipse cx="16" cy="8" rx="12" ry="4" stroke="#FFFFFF" strokeWidth="1" fill="none" opacity="0.6"/>
    </svg>
  );
}

export function GitIcon({ size = 28, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M123.6 57.5L70.5 4.4C67.6 1.5 63 1.5 60.1 4.4L4.4 60.1C1.5 63 1.5 67.6 4.4 70.5L57.5 123.6C60.4 126.5 65 126.5 67.9 123.6L123.6 67.9C126.5 65 126.5 60.4 123.6 57.5Z" fill="#F05032"/>
      <path d="M91.7 54.4C89.5 54.4 87.6 55.7 86.8 57.6L67.1 37.9C67.7 37 68.1 35.8 68.1 34.6C68.1 31 65.1 28 61.5 28C57.9 28 54.9 31 54.9 34.6C54.9 35.8 55.3 37 55.9 37.9L40 53.8C39.1 53.2 37.9 52.8 36.7 52.8C33.1 52.8 30.1 55.8 30.1 59.4C30.1 63 33.1 66 36.7 66C38 66 39.2 65.6 40.2 64.9L55.7 80.4C55.2 81.4 54.9 82.5 54.9 83.7C54.9 87.3 57.9 90.3 61.5 90.3C65.1 90.3 68.1 87.3 68.1 83.7C68.1 82.5 67.7 81.3 67.1 80.4L86.6 60.9C87.5 61.6 88.6 62 89.9 62C93.5 62 96.5 59 96.5 55.4C96.5 51.8 93.5 54.4 91.7 54.4Z" fill="white"/>
    </svg>
  );
}

export function UmlDomainIcon({ size = 48, color = "#38BDF8", ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* Class Box 1 (Top Left) */}
      <rect x="4" y="6" width="16" height="18" rx="2" stroke={color} strokeWidth="2.2" fill="none" />
      <line x1="4" y1="12" x2="20" y2="12" stroke={color} strokeWidth="2" />
      <line x1="8" y1="17" x2="16" y2="17" stroke={color} strokeWidth="1.8" opacity="0.7" />

      {/* Class Box 2 (Bottom Right) */}
      <rect x="28" y="24" width="16" height="18" rx="2" stroke={color} strokeWidth="2.2" fill="none" />
      <line x1="28" y1="30" x2="44" y2="30" stroke={color} strokeWidth="2" />
      <line x1="32" y1="35" x2="40" y2="35" stroke={color} strokeWidth="1.8" opacity="0.7" />

      {/* Directed Association Arrow */}
      <path d="M20 15H36V24" stroke={color} strokeWidth="2" strokeDasharray="3 2" fill="none" />
      <polygon points="36,24 32,19 40,19" fill={color} />
    </svg>
  );
}

export function NetworkingTcpIcon({ size = 48, color = "#10B981", ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* Central Switch / Router Node */}
      <rect x="18" y="6" width="12" height="10" rx="2" stroke={color} strokeWidth="2.2" fill="none" />
      <circle cx="21" cy="11" r="1.5" fill={color} />
      <circle cx="27" cy="11" r="1.5" fill={color} />

      {/* Network Trunk Line */}
      <line x1="24" y1="16" x2="24" y2="28" stroke={color} strokeWidth="2.2" />
      <line x1="10" y1="28" x2="38" y2="28" stroke={color} strokeWidth="2.2" />

      {/* Endpoint Drop Lines */}
      <line x1="10" y1="28" x2="10" y2="35" stroke={color} strokeWidth="2" />
      <line x1="24" y1="28" x2="24" y2="35" stroke={color} strokeWidth="2" />
      <line x1="38" y1="28" x2="38" y2="35" stroke={color} strokeWidth="2" />

      {/* Endpoint Network Nodes */}
      <circle cx="10" cy="38" r="4" stroke={color} strokeWidth="2.2" fill="none" />
      <circle cx="24" cy="38" r="4" stroke={color} strokeWidth="2.2" fill="none" />
      <circle cx="38" cy="38" r="4" stroke={color} strokeWidth="2.2" fill="none" />
    </svg>
  );
}
