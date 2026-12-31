export function BrandMonogram({ size = 38, variant = 'dark' }) {
  const stroke = variant === 'light' ? '#F2F4F1' : '#1C1D20';
  const fillBg = variant === 'light' ? '#1C1D20' : '#F2F4F1';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="32" cy="32" r="29" fill={fillBg} stroke="#FFC928" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="23" stroke={stroke} strokeOpacity="0.18" strokeWidth="1" />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fill={stroke}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="24"
        fontWeight="600"
        letterSpacing="-1.2"
      >
        TS
      </text>
    </svg>
  );
}

export function BrandWordmark({ theme = 'dark', compact = false }) {
  const textColor = theme === 'light' ? 'text-[#F2F4F1]' : 'text-[#1C1D20]';
  const mutedColor = theme === 'light' ? 'text-[#A8ACB4]' : 'text-[#5B5E66]';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0">
      <BrandMonogram size={compact ? 32 : 36} variant={theme} />
      <span className="flex flex-col leading-none min-w-0">
        <span
          className={`text-[11px] sm:text-sm font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase whitespace-nowrap ${textColor}`}
        >
          The Studio
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-medium tracking-[0.16em] sm:tracking-[0.24em] uppercase mt-1 whitespace-nowrap ${mutedColor}`}
        >
          by Saakshi<span className="hidden sm:inline"> · Shimla</span>
        </span>
      </span>
    </span>
  );
}
