import { useScrollProgress } from "@/hooks/useScrollProgress";

const RIDGE =
  "M0 6 L60 3 L110 5 L170 2 L230 6 L290 4 L350 7 L420 3 L480 6 L540 2 L610 5 L680 3 L740 7 L800 4 L870 2 L930 6 L990 4 L1050 6 L1110 3 L1200 5";
const RIDGE_WIDTH = 1200;

export default function RidgeProgress() {
  const progress = useScrollProgress();

  return (
    <svg
      className="nav-ridge"
      viewBox="0 0 1200 8"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="nav-ridge-clip" clipPathUnits="userSpaceOnUse">
          <rect x="0" y="0" width={RIDGE_WIDTH * progress} height="8" />
        </clipPath>
      </defs>
      <path className="nav-ridge-track" d={RIDGE} />
      <path className="nav-ridge-fill" d={RIDGE} clipPath="url(#nav-ridge-clip)" />
    </svg>
  );
}
