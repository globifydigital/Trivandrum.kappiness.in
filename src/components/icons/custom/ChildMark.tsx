export default function ChildMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Face Outline */}
      <circle cx="12" cy="13" r="6" />
      {/* Hair on top of the head */}
      <path d="M 5.8 12.5 C 5.8 8.5, 8.5 6, 12 6 C 15.5 6, 18.2 8.5, 18.2 12.5 C 18 9, 16 7, 12 7 C 8 7, 6 9, 5.8 12.5 Z" fill="currentColor" />
      {/* Eyes */}
      <circle cx="9.5" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
      {/* Smile */}
      <path d="M 9 14.5 a 3 3 0 0 0 6 0" />
    </svg>
  );
}
