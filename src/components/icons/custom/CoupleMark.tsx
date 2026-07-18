export default function CoupleMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Left Ring */}
      <circle cx="9" cy="14.5" r="4.5" />
      {/* Right Ring */}
      <circle cx="15" cy="14.5" r="4.5" />
      {/* Heart sitting above the rings' intersection */}
      <path d="M 12 10.5 C 7.5 7.5, 7.5 4, 10 4 C 10.8 4, 12 4.8, 12 5.5 C 12 4.8, 13.2 4, 14 4 C 16.5 4, 16.5 7.5, 12 10.5 Z" />
    </svg>
  );
}
