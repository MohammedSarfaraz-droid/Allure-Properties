interface LogoMarkProps {
  size?: number;
  fillColor?: string;
}

export default function LogoMark({ size = 24, fillColor = '#2C4A3E' }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="23" height="23" stroke={fillColor} strokeWidth="1" />
      <polygon points="0,0 24,0 0,24" fill={fillColor} />
    </svg>
  );
}
