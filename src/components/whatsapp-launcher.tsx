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
        className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_20px_rgb(20_23_28/0.35)] transition-colors hover:bg-[#075c31] sm:right-6 sm:bottom-6"
      >
        <WhatsAppIcon width={28} height={28} />
      </button>
      <div
        id="whatsapp-offices"
        popover="auto"
        className="chat inset-auto right-4 bottom-[5.5rem] m-0 w-[min(20rem,calc(100vw-2rem))] border border-line bg-white p-5 shadow-[0_16px_48px_rgb(20_23_28/0.28)] sm:right-6 sm:bottom-24"
      >
        <p className="font-semibold text-ink">Which office would you like to message?</p>
        <ul className="mt-3 grid gap-2">
          {officeList.map((office) => (
            <li key={office.id}>
              <a
                href={whatsappHref(office)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-line px-4 py-3 leading-snug text-ink transition-colors hover:border-whatsapp hover:bg-mist"
              >
                <Flag code={office.countryCode} className="h-5 w-[1.9rem]" />
                <span>
                  <span className="block font-semibold">{office.city}</span>
                  <span className="text-[0.95rem]">{office.phone}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
