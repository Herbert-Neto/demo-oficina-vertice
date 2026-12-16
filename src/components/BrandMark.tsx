interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-graphite-700 bg-graphite-900 shadow-inner"
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 14L32 52L52 14H42L32 34L22 14H12Z" fill="#F97316" />
          <path d="M26.5 14L32 25L37.5 14H26.5Z" fill="#F4F5F7" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-[0.12em] text-[#F4F5F7] uppercase sm:text-[1.05rem]">
          Oficina <span className="text-accent-500">Vértice</span>
        </span>
        {!compact && (
          <span className="mt-1 font-mono text-[10px] tracking-[0.18em] text-[#9CA3AF] uppercase">
            Mecânica Automotiva
          </span>
        )}
      </span>
    </span>
  );
}
