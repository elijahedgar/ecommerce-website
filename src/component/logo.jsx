
function LogoOne() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="auto"
      viewBox="0 0 350 100"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="100%" height="100%" fill="white" />

      <g transform="translate(0,10)">
        <rect x="0" y="10" width="60" height="60" rx="8" fill="#000" />
        <path
          d="M15 20 a15 15 0 0 1 30 0"
          fill="none"
          stroke="#000"
          strokeWidth="6"
        />
        <text
          x="30"
          y="55"
          textAnchor="middle"
          fontFamily="Arial Black, sans-serif"
          fontSize="40"
          fill="white"
        >
          G
        </text>
      </g>

      <text
        x="80"
        y="65"
        fontFamily="Georgia, serif"
        fontWeight="bold"
        fontSize="56"
        fill="#000"
      >
        arderobe
      </text>
    </svg>
  );
}
export default LogoOne