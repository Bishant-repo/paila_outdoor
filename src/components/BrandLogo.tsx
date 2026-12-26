import Image from "next/image";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_DIMENSIONS = {
  sm: { width: 112, height: 48 },
  md: { width: 136, height: 58 },
  lg: { width: 210, height: 89 },
};

/**
 * Preserves the exact official PAILA (पाइLA) brand logo mark without redrawing,
 * distorting, or altering its typography, mountain crest, or footprints.
 */
export function BrandLogo({
  variant = "dark",
  showTagline = false,
  size = "md",
  className = "",
}: BrandLogoProps) {
  const dims = SIZE_DIMENSIONS[size];
  const src =
    variant === "light"
      ? "/brand/paila-logo-mark-light.png"
      : "/brand/paila-logo-mark-dark.png";

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <Image
        src={src}
        alt="PAILA (पाइLA) — Every Step Tells a Story"
        width={dims.width}
        height={dims.height}
        priority
        className="h-auto w-auto object-contain"
        style={{ maxHeight: dims.height }}
      />
      {showTagline && (
        <span
          className={`mt-1.5 font-serif italic tracking-[0.04em] ${
            size === "lg" ? "text-sm" : "text-[11px]"
          } ${variant === "light" ? "text-[#EAE3D6]/85" : "text-[#262420]/80"}`}
        >
          Every Step Tells a Story.
        </span>
      )}
    </span>
  );
}
