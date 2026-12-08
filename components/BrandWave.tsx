import brandWave from "@/assets/brand-wave.png.asset.json";

export function BrandWave({ className = "" }: { className?: string }) {
  return (
    <img
      src={brandWave.url}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full object-fill md:h-20 ${className}`}
    />
  );
}

/** The slim nested curve, with all three ribbons tapering to nothing at both edges. */
export function WaveSweepNestedThin({ fillClassName = "fill-surface-white", accentClassName = "fill-brand-red" }: { fillClassName?: string; accentClassName?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 -bottom-px h-20 w-full md:h-32"
    >
      <path d="M0 186 C360 232 700 226 980 152 C1160 104 1330 58 1440 48 L1440 240 L0 240 Z" className={fillClassName} />
      <path d="M0 186 C360 229.5 700 223.5 980 148.5 C1160 102.4 1330 57.7 1440 48 C1330 58 1160 104 980 152 C700 226 360 232 0 186 Z" className={accentClassName} />
      <path d="M0 186 C360 226.5 700 215 980 144 C1160 100.5 1330 57.5 1440 48 C1330 57.7 1160 102.4 980 148.5 C700 223.5 360 229.5 0 186 Z" className="fill-brand-deep" />
      <path d="M0 186 C360 223 700 208 980 139 C1160 98 1330 57 1440 48 C1330 57.5 1160 100.5 980 144 C700 215 360 226.5 0 186 Z" className="fill-brand-sky" />
    </svg>
  );
}
