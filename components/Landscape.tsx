// The illustration and its lights share a 1774 × 887 coordinate system at every crop.
export default function Landscape({ playing }: { playing: boolean }) {
  return (
    <div className="panorama" aria-hidden="true">
      <div className="scene" data-playing={playing}>
        <svg viewBox="0 0 1774 887" className="cabin-light">
          <defs>
            <radialGradient id="warm-halo">
              <stop stopColor="#ffc078" stopOpacity=".75" />
              <stop offset=".42" stopColor="#ff993f" stopOpacity=".35" />
              <stop offset="1" stopColor="#ff773c" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="glass" x2="0" y2="1">
              <stop stopColor="#ffac4f" />
              <stop offset="1" stopColor="#fff0bc" />
            </linearGradient>
            <linearGradient id="reflections" x2="0" y2="1">
              <stop stopColor="#ffdca4" />
              <stop offset="1" stopColor="#ff9e54" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="1200" cy="425" rx="500" ry="180" fill="url(#warm-halo)" opacity=".24" />
          <ellipse cx="1419" cy="602" rx="136" ry="98" fill="url(#warm-halo)" />
          <path
            fill="url(#glass)"
            d="M1397 584h20v16h-20z M1420 583h21v17h-21z M1397 603h20v16h-20z M1420 603h21v16h-21z"
          />
          <ellipse cx="1420" cy="767" rx="85" ry="67" fill="url(#warm-halo)" opacity=".6" />
          <path
            fill="url(#reflections)"
            opacity=".9"
            d="M1394 729h48l-8 2h-40z M1385 735h46l12 1-25 2h-27z M1402 741h44l-4 3h-39z M1387 748h56l-9 3h-45z M1394 754h19v3h-15z M1420 754h34l-7 3h-27z M1376 763h57l-8 3h-48z M1398 770h56l-13 4h-42z M1383 779h42v3h-44z M1414 785h47v2h-49z M1391 793h46v3h-55z M1401 803h48v2h-58z M1380 815h70l-10 3h-65z M1391 826h40v2h-40z"
          />
        </svg>
      </div>
    </div>
  );
}
