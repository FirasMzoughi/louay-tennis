// Top-down half-court drawn in chalk lines. Decorative; hidden from screen readers.
export default function CourtLines() {
  return (
    <svg className="courtlines" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="40" y="24" width="320" height="472" />
        <path d="M100 24V496M300 24V496M40 260H360M100 260H300M200 260V496" />
      </g>
      <path d="M20 260H380" stroke="currentColor" strokeWidth="5" opacity="0.9" />
    </svg>
  );
}
