type WithinYouLogoProps = {
  size?: number;
  className?: string;
};

export default function WithinYouLogo({
  size = 140,
  className = "",
}: WithinYouLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M88 333 C44 226 93 82 250 62 C407 82 456 226 412 333"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <text
        x="120"
        y="286"
        fill="currentColor"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="150"
        letterSpacing="-26"
      >
        W
      </text>

      <text
        x="215"
        y="286"
        fill="currentColor"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="150"
        letterSpacing="-26"
      >
        W
      </text>

      <text
        x="292"
        y="326"
        fill="currentColor"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="142"
        letterSpacing="-10"
      >
        Y
      </text>

      <defs>
        <path id="withinYouArc" d="M140 365 C190 420 310 420 360 365" />
      </defs>

      <text
        fill="currentColor"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="26"
        letterSpacing="15"
      >
        <textPath href="#withinYouArc" startOffset="50%" textAnchor="middle">
          WITHIN YOU
        </textPath>
      </text>
    </svg>
  );
}