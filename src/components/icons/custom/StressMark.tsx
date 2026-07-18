export default function StressMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Canopy/Brain Outline */}
      <path d="M 10 17.5 C 7.5 17.5, 5.5 16, 4.8 14 C 4 12, 4.2 9.8, 5.8 8.5 C 5.5 7.5, 5.8 6.5, 6.8 5.8 C 7.8 5, 9.2 5.2, 10 6 C 10.8 5, 12 4, 13.5 4 C 16 4, 18 5.8, 18.5 8.2 C 19.5 8.5, 20.2 9.2, 20.5 10.2 C 21 11.5, 20.8 13, 19.8 14.2 C 19 16, 17.5 17.5, 14 17.5" />
      {/* Trunk */}
      <path d="M 10 17.5 v 4 h 4 v -4" />
      {/* Lightning Bolt Inside */}
      <path d="M 13 7 L 9 12 h 3.5 L 11 16 L 15 11 h -3.5 Z" />
    </svg>
  );
}
