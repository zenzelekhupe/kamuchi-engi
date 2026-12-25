import { serviceOptions } from "@/content/services";
import { officeList } from "@/content/site";

/** The bar across the opening photograph. It opens the quotation form with both answers filled in. */
export function QuoteFinder() {
  return (
    <form
      action="/request-a-quote"
      className="on-dark hidden max-w-4xl border border-white/20 bg-night/60 backdrop-blur-sm md:grid md:grid-cols-[1.5fr_1fr_auto]"
    >
      <label className="px-6 pt-4 pb-3">
        <span className="label">What do you need?</span>
        <select name="service" defaultValue="" className="field min-h-10! border-0! p-0! shadow-none!">
          <option value="">Any service</option>
          {serviceOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="border-l border-white/20 px-6 pt-4 pb-3">
        <span className="label">Nearest office</span>
        <select name="office" defaultValue="" className="field min-h-10! border-0! p-0! shadow-none!">
          <option value="">Choose a city</option>
          {officeList.map((o) => (
            <option key={o.id} value={o.id}>
              {o.city}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-red px-8!">
        Start a quote
      </button>
    </form>
  );
}
