export default function FamilyMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Left Adult Head */}
      <circle cx="7" cy="10" r="2.2" />
      {/* Left Adult Shoulder */}
      <path d="M 3 19 c 0 -3, 1.5 -4.5, 4 -4.5 s 4 1.5, 4 4.5" />
      
      {/* Right Adult Head */}
      <circle cx="17" cy="10" r="2.2" />
      {/* Right Adult Shoulder */}
      <path d="M 13 19 c 0 -3, 1.5 -4.5, 4 -4.5 s 4 1.5, 4 4.5" />
      
      {/* Center Child Head */}
      <circle cx="12" cy="13" r="1.7" />
      {/* Center Child Shoulder */}
      <path d="M 9 20 c 0 -2.2, 1 -3.2, 3 -3.2 s 3 1, 3 3.2" />
    </svg>
  );
}
