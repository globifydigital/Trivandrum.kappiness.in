export default function GriefMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Center Heart */}
      <path d="M 12 17.5 C 9.5 14, 9.5 11, 10.8 9.5 C 11.5 8.8, 12 9.5, 12 9.5 C 12 9.5, 12.5 8.8, 13.2 9.5 C 14.5 11, 14.5 14, 12 17.5 Z" />
      {/* Left Wing / Cradling Hand */}
      <path d="M 8.5 16.5 C 5.5 17.5, 3 15, 3 12 C 3 9, 5.5 7.5, 7.5 7.5 C 9 7.5, 10 9, 10 11" />
      {/* Right Wing / Cradling Hand */}
      <path d="M 15.5 16.5 C 18.5 17.5, 21 15, 21 12 C 21 9, 18.5 7.5, 16.5 7.5 C 15 7.5, 14 9, 14 11" />
    </svg>
  );
}
