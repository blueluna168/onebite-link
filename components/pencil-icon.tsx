type PencilIconProps = {
  className?: string;
};

export default function PencilIcon({ className }: PencilIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M13.2 3.6a1.7 1.7 0 0 1 2.4 0l.8.8a1.7 1.7 0 0 1 0 2.4L7.5 15.7l-4 .8.8-4z" />
      <path d="M11.6 5.2l3.2 3.2" />
    </svg>
  );
}
