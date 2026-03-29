export function LuxuryDivider() {
  return (
    <div className="relative h-24 w-full overflow-hidden md:h-32">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 20C179.233 89.1318 333.949 124.446 576 86C792.444 51.6105 1008.49 -4.38041 1440 89V180H0V20Z"
          fill="#6a0f1a"        
        />
        <path
          d="M0 56C180 132 380 156 650 109C924 61 1164 14 1440 76"
          stroke="rgba(23,21,19,0.08)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}