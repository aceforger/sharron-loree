export default function Squiggle({ className = '' }) {
  return (
    <svg
      className={`squiggle ${className}`}
      viewBox="0 0 240 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 10 Q 30 2 60 8 T 120 8 T 180 8 T 238 8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}