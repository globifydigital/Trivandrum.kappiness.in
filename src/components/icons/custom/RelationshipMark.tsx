export default function RelationshipMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Left Head */}
      <circle cx="9" cy="8.5" r="2.5" />
      {/* Right Head */}
      <circle cx="15" cy="8.5" r="2.5" />
      {/* Left Shoulder */}
      <path d="M 5 19 c 0 -3.5, 2 -5, 5 -5 c 1 0, 1.8 0.5, 2.2 1" />
      {/* Right Shoulder */}
      <path d="M 19 19 c 0 -3.5, -2 -5, -5 -5 c -1 0, -1.8 0.5, -2.2 1" />
      {/* Central Heart */}
      <path d="M 12 13.5 c -1 -1.5, -3 -1.5, -4 0 c -1 1.2 -0.8 3.2 1.5 5.2 l 2.5 2.3 l 2.5 -2.3 c 2.3 -2, 2.5 -4, 1.5 -5.2 c -1 -1.5, -3 -1.5, -4 0 Z" />
    </svg>
  );
}
