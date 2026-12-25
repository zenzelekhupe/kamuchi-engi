import { references } from "@/content/company";

/** The reference list set as one run of type instead of a grid of logos the company never supplied. */
export function ReferenceWall() {
  return (
    <ul className="mx-auto max-w-5xl text-center font-serif text-[clamp(1.75rem,1.1rem+2.4vw,3.1rem)] leading-[1.28] text-ink italic">
      {references.map((r, i) => (
        <li key={r.name} className="inline">
          {r.name}
          {r.place && <span className="ml-1 font-sans text-[max(0.75rem,0.36em)] whitespace-nowrap text-body not-italic"> {r.place}</span>}
          {i < references.length - 1 && <span className="text-accent">, </span>}
        </li>
      ))}
    </ul>
  );
}
