# Kamuchi Engineering website

Corporate website for Kamuchi Engineering (Johannesburg and Lusaka). Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4. Every page is static; the only server code is the form endpoint at `/api/enquiries`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npm run test:e2e   # run `npm run build` first
```

## Turn on form emails

The contact and quotation forms send email through any SMTP mailbox. Copy `.env.example` to `.env.local` for local work, and set the same variables in the Vercel project under Settings, Environment Variables, then redeploy.

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | Mail server, for example the one your mail host lists for outgoing mail |
| `SMTP_PORT` | `587` (default) or `465` |
| `SMTP_USER`, `SMTP_PASS` | Mailbox login. Keep these out of the repository |
| `ENQUIRY_TO` | Where enquiries go. Defaults to Kay@Kamuchi.co.za |
| `ENQUIRY_FROM` | Sender address, which normally has to belong to the same mailbox |
| `NEXT_PUBLIC_SITE_URL` | Public address, once a custom domain is connected |

Until `SMTP_HOST` is set, the forms tell the visitor that the message was not sent and offer a prefilled WhatsApp message or email to the right office.

The endpoint checks every field on the server, checks each attachment's real file type (JPG, PNG, WebP or PDF, up to 5 files and 4 MB in total), refuses posts from other websites, drops spam caught by a hidden field, and limits each address to 5 messages in 10 minutes. The limit is held in memory per server instance, so it slows abuse but is not a hard cap. Submissions are emailed and are not stored.

## Change the content

| What | Where |
| --- | --- |
| Phone numbers, email, offices | `src/content/site.ts` |
| Services | `src/content/services.ts` |
| Industries, references, benefits, values, cleaning steps | `src/content/company.ts` |
| Gallery | `src/content/gallery.ts` |

The profile gives no street addresses, so the site shows cities only. Adding `streetAddress` to an office in `site.ts` shows the address and a Google Map on the contact page.

## Where the images come from

- `src/images/site` and `src/images/parts`: taken from the 2022 Kamuchi Engineering company profile. The component pictures, rooftop unit, ceiling cassette and conveyor bend look like supplier or catalogue images. Kamuchi should confirm it may publish them.
- `src/images/general`: free-licence Unsplash photographs that illustrate a type of work or an industry. They are never presented as Kamuchi projects. All of them have been toned to one cool black and white, so on this site colour means a picture from the company profile and black and white means illustration. Keep that rule when adding pictures.
- `public/brand/kamuchi-logo.svg`: the logo, extracted as vector artwork from the profile.
