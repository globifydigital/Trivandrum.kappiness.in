export default function SleepMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Crescent Moon */}
      <path d="M 12.5 5.5 c -3.5 0 -6.5 3 -6.5 6.5 s 3 6.5 6.5 6.5 c -1.5 -1 -2.5 -3 -2.5 -6.5 s 1 -5.5 2.5 -6.5 Z" />
      {/* Small z */}
      <path d="M 14.5 11 h 2.5 l -2.5 3 h 2.5" />
      {/* Large Z */}
      <path d="M 17.5 5.5 h 3.5 l -3.5 4 h 3.5" />
    </svg>
  );
}
