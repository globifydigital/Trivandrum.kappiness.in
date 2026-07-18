export default function BriefcaseMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Handle */}
      <path d="M 8 10 V 7 a 2 2 0 0 1 2 -2 h 4 a 2 2 0 0 1 2 2 v 3" />
      {/* Main Body */}
      <rect x="3" y="10" width="18" height="10" rx="2" />
      {/* Horizontal dividing line split by the latch */}
      <path d="M 3 14 h 7.5" />
      <path d="M 13.5 14 h 7.5" />
      {/* Latch */}
      <rect x="10.5" y="12.5" width="3" height="3" rx="0.5" />
    </svg>
  );
}
