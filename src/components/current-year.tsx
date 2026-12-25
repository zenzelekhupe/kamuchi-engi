"use client";

/** Prerendered with the build year, then corrected in the visitor's browser. */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
