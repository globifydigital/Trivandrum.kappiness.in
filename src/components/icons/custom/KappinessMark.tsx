export default function KappinessMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Spiral Inside */}
      <path d="M 12 11 c 0 -0.5, 0.5 -1, 1 -1 c 0.8 0, 1.2 0.8, 1 1.5 c -0.3 0.8 -1.2 1.2 -2 1 c -1.2 -0.3 -1.8 -1.5 -1.5 -2.7 c 0.3 -1.5, 1.8 -2.3, 3.2 -2" />
      {/* Droplet/Leaf on bottom-left */}
      <path d="M 6.5 18 C 5.5 19, 5.5 20.2, 6.5 20.8 C 7.5 20.2, 7.5 19, 6.5 18 Z" />
    </svg>
  );
}
