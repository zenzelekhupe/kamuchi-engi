/* eslint-disable @next/next/no-img-element -- vector logo, nothing for the image optimiser to do */
export function Logo({ className = "h-16 w-auto" }: { className?: string }) {
  return (
    <img
      src="/brand/kamuchi-logo.svg"
      width={257}
      height={219}
      alt="Kamuchi Engineering"
      className={className}
    />
  );
}
