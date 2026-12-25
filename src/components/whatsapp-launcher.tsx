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
        className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full border border-white/25 bg-night text-white transition-colors duration-500 hover:bg-whatsapp lg:right-7 lg:bottom-7"
      >
        <WhatsAppIcon width={25} height={25} />
      </button>
      <div
        id="whatsapp-offices"
        popover="auto"
        className="chat inset-auto right-4 bottom-20 m-0 w-[min(21rem,calc(100vw-2rem))] border border-line bg-ivory p-6 text-body shadow-[0_1rem_3rem_rgb(17_18_21/0.25)] lg:right-7 lg:bottom-24"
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
                <Flag code={office.countryCode} className="h-5 w-[1.9rem]" />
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
