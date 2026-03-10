interface PopcornProps {
  className?: string;
}

export function Popcorn({ className = "w-6 h-6" }: PopcornProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Popcorn pieces on top */}
      <circle cx="8" cy="4" r="1.5" fill="currentColor" />
      <circle cx="12" cy="3" r="1.5" fill="currentColor" />
      <circle cx="16" cy="4" r="1.5" fill="currentColor" />
      <circle cx="10" cy="5.5" r="1.2" fill="currentColor" />
      <circle cx="14" cy="5.5" r="1.2" fill="currentColor" />
      <circle cx="7" cy="6.5" r="1" fill="currentColor" />
      <circle cx="17" cy="6.5" r="1" fill="currentColor" />
      <circle cx="12" cy="6" r="1" fill="currentColor" />
      
      {/* Bucket/container */}
      <path d="M7 8 L6 21 L18 21 L17 8 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      
      {/* Stripes on bucket */}
      <path d="M8 11 L7.5 14" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <path d="M12 11 L11.5 14" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <path d="M16 11 L15.5 14" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      
      <path d="M7.8 16 L7.3 19" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <path d="M11.8 16 L11.3 19" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <path d="M15.8 16 L15.3 19" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      
      {/* Top rim of bucket */}
      <path d="M6 8 L18 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
