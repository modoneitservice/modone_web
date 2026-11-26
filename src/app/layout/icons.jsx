// Tiny inline icon set (no icon library needed). Add new icons to PATHS.
const PATHS = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" />
      <rect x="14" y="3" width="7" height="5" />
      <rect x="14" y="12" width="7" height="9" />
      <rect x="3" y="16" width="7" height="5" />
    </>
  ),
  suppliers: (
    <>
      <path d="M1 6h13v10H1z" />
      <path d="M14 9h4l3 3v4h-7z" />
      <circle cx="5.5" cy="18" r="2" />
      <circle cx="17.5" cy="18" r="2" />
    </>
  ),
  companies: (
    <>
      <path d="M4 21V4h10v17" />
      <path d="M14 9h6v12" />
      <path d="M8 8h2M8 12h2M8 16h2M2 21h20" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
