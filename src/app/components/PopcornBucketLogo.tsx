interface PopcornBucketLogoProps {
  className?: string;
}

export function PopcornBucketLogo({ className = '' }: PopcornBucketLogoProps) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bucket base - trapezoid shape with white background */}
      <path 
        d="M25 50 L30 90 C30 92 32 95 35 95 L65 95 C68 95 70 92 70 90 L75 50 Z" 
        fill="#FFFFFF"
        stroke="#D4AF37"
        strokeWidth="2"
      />
      
      {/* Black and Gold Vertical Stripes */}
      <clipPath id="bucketClip">
        <path d="M25 50 L30 90 C30 92 32 95 35 95 L65 95 C68 95 70 92 70 90 L75 50 Z" />
      </clipPath>
      
      <g clipPath="url(#bucketClip)">
        {/* Gold stripes */}
        <path d="M25 50 L27.5 90 L32 90 L29.5 50 Z" fill="#D4AF37" />
        <path d="M34 50 L36.5 90 L41 90 L38.5 50 Z" fill="#D4AF37" />
        <path d="M43 50 L45.5 90 L50 90 L47.5 50 Z" fill="#D4AF37" />
        <path d="M52 50 L54.5 90 L59 90 L56.5 50 Z" fill="#D4AF37" />
        <path d="M61 50 L63.5 90 L68 90 L65.5 50 Z" fill="#D4AF37" />
        <path d="M70 50 L72.5 90 L75 90 L75 50 Z" fill="#D4AF37" />
        
        {/* Black stripes */}
        <path d="M29.5 50 L32 90 L36.5 90 L34 50 Z" fill="#000000" />
        <path d="M38.5 50 L41 90 L45.5 90 L43 50 Z" fill="#000000" />
        <path d="M47.5 50 L50 90 L54.5 90 L52 50 Z" fill="#000000" />
        <path d="M56.5 50 L59 90 L63.5 90 L61 50 Z" fill="#000000" />
        <path d="M65.5 50 L68 90 L72.5 90 L70 50 Z" fill="#000000" />
      </g>
      
      {/* Bucket top rim */}
      <ellipse 
        cx="50" 
        cy="50" 
        rx="25" 
        ry="5" 
        fill="#D4AF37"
      />
      <ellipse 
        cx="50" 
        cy="50" 
        rx="25" 
        ry="5" 
        fill="none"
        stroke="#D4AF37"
        strokeWidth="2"
      />
    </svg>
  );
}
