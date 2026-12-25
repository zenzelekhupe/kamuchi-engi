"use client";

import { officeList, telHref } from "@/content/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="on-dark bg-night">
      <div className="wrap pt-48 pb-28">
      <h1 className="t-1">This page did not load</h1>
      <p className="lead mt-5 max-w-xl">Try again. If it still fails, call us and we will help you directly.</p>
      <button type="button" onClick={reset} className="btn btn-red mt-8">
        Try again
      </button>
      <ul className="mt-8">
        {officeList.map((office) => (
          <li key={office.id}>
            {office.city}:{" "}
            <a className="inline-link" href={telHref(office)}>
              {office.phone}
            </a>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
