type EnergyIconName = "Solis" | "Noea" | "Veyra" | "Elara";

export function EnergyIcon({
  type,
  size = 72,
  className = "",
}: {
  type: EnergyIconName;
  size?: number;
  className?: string;
}) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    fill: "none",
    className,
  };

 if (type === "Solis") {

  return (

    <svg {...props}>

      <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.5" />

      <path

        d="M50 8 L57 43 L92 50 L57 57 L50 92 L43 57 L8 50 L43 43 Z"

        stroke="currentColor"

        strokeWidth="1.5"

        strokeLinejoin="round"

      />

      <path

        d="M50 20 L54 46 L80 50 L54 54 L50 80 L46 54 L20 50 L46 46 Z"

        stroke="currentColor"

        strokeWidth="1.1"

        strokeLinejoin="round"

      />

      <path d="M50 8 V92" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />

      <path d="M8 50 H92" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />

      <path d="M24 24 L76 76" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />

      <path d="M76 24 L24 76" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />

    </svg>

  );

}

  if (type === "Noea") {
    return (
      <svg {...props}>
        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="72" cy="27" r="5.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 59 C25 45, 37 35, 55 43 C45 45, 39 55, 34 67" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M10 69 C28 58, 45 52, 63 58 C73 62, 82 62, 90 58" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 78 C30 70, 48 67, 66 72 C76 75, 84 75, 90 72" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M20 62 C31 51, 42 44, 55 43 C46 50, 42 58, 39 66" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M30 70 C40 62, 52 58, 64 60" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "Veyra") {
    return (
      <svg {...props}>
        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="50" cy="50" r="12" stroke="currentColor" strokeWidth="1.6" />
        <path d="M50 8 V24" stroke="currentColor" strokeWidth="1.6" />
        <path d="M50 76 V92" stroke="currentColor" strokeWidth="1.6" />
        <path d="M50 24 H35 C26 24 18 32 18 42 V58" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M50 76 H35 C26 76 18 68 18 58" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M50 24 H65 C74 24 82 32 82 42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M50 76 H65 C74 76 82 68 82 58" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M35 36 H50 V24" stroke="currentColor" strokeWidth="1.6" />
        <path d="M65 36 H50" stroke="currentColor" strokeWidth="1.6" />
        <path d="M35 64 H50 V76" stroke="currentColor" strokeWidth="1.6" />
        <path d="M65 64 H50" stroke="currentColor" strokeWidth="1.6" />
        <path d="M30 50 H38" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M62 50 H70" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="50" cy="18" r="2.6" fill="currentColor" />
      <circle cx="35" cy="25" r="2.6" fill="currentColor" />
      <circle cx="65" cy="25" r="2.6" fill="currentColor" />
      <path d="M50 34 C38 45, 39 61, 50 70 C61 61, 62 45, 50 34 Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M50 70 V88" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M50 70 C36 65, 24 55, 20 43 C34 43, 44 52, 50 70 Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M50 70 C64 65, 76 55, 80 43 C66 43, 56 52, 50 70 Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M50 66 C41 58, 34 46, 35 34 C45 36, 50 48, 50 66 Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M50 66 C59 58, 66 46, 65 34 C55 36, 50 48, 50 66 Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M50 86 C42 75, 30 75, 22 80 C30 94, 44 93, 50 86 Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M50 86 C58 75, 70 75, 78 80 C70 94, 56 93, 50 86 Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}