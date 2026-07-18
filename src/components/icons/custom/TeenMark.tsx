export default function TeenMark(props: React.SVGProps<SVGSVGElement>) {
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
      {/* Head */}
      <circle cx="12" cy="9" r="3" />
      {/* Shoulders */}
      <path d="M 6 20 c 0 -4.5, 2 -6, 6 -6 s 6 1.5, 6 6" />
    </svg>
  );
}
