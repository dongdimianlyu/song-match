// AIIcon: A highly detailed, animated, chrome-inspired AI icon for the UI header
export default function AIIcon() {
  return (
    <span className="inline-block w-12 h-12 rounded-full bg-gradient-to-tr from-[var(--lux-accent)] to-[var(--lux-accent3)] shadow-[0_0_24px_4px_var(--lux-accent2)] flex items-center justify-center animate-pulse-slow">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="ai-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00ffe7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#23272f" stopOpacity="0.1" />
          </radialGradient>
          <linearGradient id="chrome" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b8c6db" />
            <stop offset="1" stopColor="#6f7c8b" />
          </linearGradient>
          <linearGradient id="chrome2" x1="0" y1="36" x2="36" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7afcff" />
            <stop offset="1" stopColor="#b8c6db" />
          </linearGradient>
        </defs>
        {/* Outer glow */}
        <circle cx="18" cy="18" r="16" fill="url(#ai-glow)" />
        {/* Chrome ring */}
        <circle cx="18" cy="18" r="13" stroke="url(#chrome)" strokeWidth="2.5" fill="url(#chrome2)" />
        {/* Futuristic AI circuit pattern */}
        <g className="animate-spin-slow" style={{ transformOrigin: '50% 50%' }}>
          <path d="M18 10v4M18 22v4M10 18h4M22 18h4" stroke="#00ffe7" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 13.5l2.5 2.5M22.5 22.5l-2.5-2.5M13.5 22.5l2.5-2.5M22.5 13.5l-2.5 2.5" stroke="#7afcff" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Chrome highlight */}
        <ellipse cx="18" cy="12" rx="6" ry="2" fill="#fff" fillOpacity="0.18" />
      </svg>
      <style jsx>{`
        .animate-spin-slow {
          animation: spin-slow 6s linear infinite;
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </span>
  );
} 