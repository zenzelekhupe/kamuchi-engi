import type { Office } from "@/content/site";

/** Simplified national flags, drawn inline so they look the same on every device. */
export function Flag({ code, className = "h-6 w-9" }: { code: Office["countryCode"]; className?: string }) {
  if (code === "ZA") {
    return (
      <svg viewBox="0 0 90 60" className={className} role="img" aria-label="South African flag">
        <path fill="#e03c31" d="M0 0h90v30H0z" />
        <path fill="#001489" d="M0 30h90v30H0z" />
        <path fill="none" stroke="#fff" strokeWidth="20" d="M0 0l45 30L0 60M45 30h45" />
        <path fill="#000" d="M0 0l45 30L0 60z" />
        <path fill="none" stroke="#ffb81c" strokeWidth="20" d="M0 0l45 30L0 60" clipPath="url(#za-hoist)" />
        <clipPath id="za-hoist">
          <path d="M0 0l45 30L0 60z" />
        </clipPath>
        <path fill="none" stroke="#007749" strokeWidth="12" d="M0 0l45 30L0 60M45 30h45" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 90 60" className={className} role="img" aria-label="Zambian flag">
      <path fill="#198a00" d="M0 0h90v60H0z" />
      <path fill="#de2010" d="M57 22h11v38H57z" />
      <path fill="#000" d="M68 22h11v38H68z" />
      <path fill="#ef7d00" d="M79 22h11v38H79z" />
      <path
        fill="#ef7d00"
        d="M57 9c5-3 10-2 14 2l2-3 2 3c4-4 9-5 14-2-5 0-8 2-10 5 2 0 4 1 5 2-3 0-6 1-8 3l-3 2-3-2c-2-2-5-3-8-3 1-1 3-2 5-2-2-3-5-5-10-5Z"
      />
    </svg>
  );
}
