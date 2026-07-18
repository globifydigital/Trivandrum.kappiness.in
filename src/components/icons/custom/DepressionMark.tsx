export default function DepressionMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Cloud Outline */}
      <path d="M 5.5 14 C 4 14, 3 13, 3 11.5 C 3 9.5, 5 8, 7 8.5 C 8 6, 10 5, 13.5 5 C 17 5, 19.5 7, 19.5 10 C 20.5 10, 21.5 11, 21.5 12 C 21.5 13.5, 20.5 14, 18.5 14 Z" />
      {/* Three Slanted Rain Drops */}
      <path d="M 9 17 l -2 4" />
      <path d="M 13 17 l -2 4" />
      <path d="M 17 17 l -2 4" />
    </svg>
  );
}
