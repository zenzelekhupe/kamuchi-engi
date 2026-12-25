import type { CSSProperties } from "react";

/** A headline whose words rise into place one after another. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="word">
        <span style={{ "--i": i } as CSSProperties}>{word}</span>
      </span>
    </span>
  ));
}
