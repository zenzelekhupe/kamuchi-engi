import { references } from "@/content/company";

/** The reference list set as one run of type instead of a grid of logos the company never supplied. */
export function ReferenceWall({ className = "" }: { className?: string }) {
  return (
    <ul className={`text-[clamp(1.55rem,1rem+2.1vw,2.9rem)] leading-[1.22] tracking-[-0.022em] ${className}`}>
      {references.map((r, i) => (
        <li key={r.name} className="inline">
          <span className="font-semibold text-ink [font-stretch:88%]">{r.name}</span>
          {r.place && <span className="font-serif text-[0.62em] tracking-normal"> {r.place}</span>}
          {i < references.length - 1 && <span className="text-red">, </span>}
        </li>
      ))}
    </ul>
  );
}
