/* eslint-disable @next/next/no-img-element -- vector logo, nothing for the image optimiser to do */
export function Logo({ className = "h-16 w-auto", light = false }: { className?: string; light?: boolean }) {
  return (
    <img
      src={light ? "/brand/kamuchi-logo-light.svg" : "/brand/kamuchi-logo.svg"}
      width={257}
      height={219}
      alt="Kamuchi Engineering"
      className={className}
    />
  );
}
