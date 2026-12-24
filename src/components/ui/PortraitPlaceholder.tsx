/** Siluet sementara sampai file /public/portrait.png tersedia. */
export function PortraitPlaceholder() {
  const fill = "var(--surface-2)";
  const stroke = "var(--border-strong)";

  return (
    <div className="relative h-full w-full">
      <svg
        viewBox="0 0 400 500"
        className="h-full w-full"
        role="img"
        aria-label="Foto portrait akan ditampilkan di sini"
      >
        {/* bahu */}
        <path
          d="M30 500c0-110 66-168 170-168s170 58 170 168z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.5"
        />
        {/* leher */}
        <path d="M168 270h64v70c-20 14-44 14-64 0z" fill={fill} stroke={stroke} strokeWidth="1.5" />
        {/* kepala */}
        <ellipse cx="200" cy="190" rx="78" ry="92" fill={fill} stroke={stroke} strokeWidth="1.5" />
      </svg>
      {process.env.NODE_ENV !== "production" && (
        <p className="absolute inset-x-0 bottom-6 text-center font-mono text-xs text-muted">
          Taruh foto di public/portrait.png
        </p>
      )}
    </div>
  );
}
