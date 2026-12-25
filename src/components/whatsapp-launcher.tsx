import { officeList, whatsappHref } from "@/content/site";
import { Flag } from "./flag";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp button. Uses the native popover, so it needs no client JavaScript. */
export function WhatsAppLauncher() {
  return (
    <div className="no-print">
      <button
        type="button"
        popoverTarget="whatsapp-offices"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-navy-950/25 transition-transform hover:scale-105 lg:right-6 lg:bottom-6"
      >
        <WhatsAppIcon width={28} height={28} />
      </button>
      <div
        id="whatsapp-offices"
        popover="auto"
        className="chat inset-auto right-4 bottom-20 m-0 w-[min(21rem,calc(100vw-2rem))] card p-6 text-body shadow-card-hover lg:right-6 lg:bottom-24"
      >
        <p className="t-3 text-ink">Which office would you like to message?</p>
        <ul className="mt-4">
          {officeList.map((office) => (
            <li key={office.id}>
              <a
                href={whatsappHref(office)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-t border-line py-3.5 leading-snug text-ink transition-colors hover:text-accent"
              >
                <Flag code={office.countryCode} className="h-6 w-9 rounded" />
                <span>
                  <span className="block font-semibold">{office.city}</span>
                  <span className="note">{office.phone}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
