# Project

Website for Hollingshead Harbor: React on Vite, served by Vercel, with Vercel functions in `api/`.

## Data

- Jobs, equipment and harbors are JSON in `src/constants/careers/`, `src/constants/equipment/` and `src/constants/harbors/`. Add a job, boat or harbor there; it needs no code change.

## How the pages look

- Red fill (`btn-primary`) marks the job action only: Apply for a Job, and Submit on the form. The header and the phone bar show it on every page with the phone number beside it as `btn-outline`. The phone bar hides while the application is on screen.
- A call button inside a page is navy (`btn-secondary`), a second action beside it is `btn-outline`, and a page section holds at most one filled button.
- Keep the ground white. Navy and red from the logo are the only colors; red also marks harbors and the current menu item. Separate sections with `border-line` or `surface-cool`, never a dark band, a gradient or a color wash over a photograph.
- Use `page-title` for the one h1, `section-title` for h2, body text of 16px or more, and `max-w-measure` for paragraphs. No spaced-out capitals, no small label over a heading, no centered text blocks.
- Start an inner page with breadcrumbs, the h1 on white, then content. Its main action or answer shows without scrolling at 390 and 1440 wide.
- Build structure from ruled lists and columns, not cards, icon tiles or boxes. Corners are `rounded-md`, and content has no shadow.
- Show a photograph at its own shape with nothing on top, never wider than its real pixels: 660 for `marine-operations`, `barge-loading` and `towboat-stone`, 653 for `company-team`. Every photograph is one SRM publishes itself.
- Section padding is `py-14 md:py-20` at most, inside `container-page`.
- Only the chart moves. Nothing waits for a script or a scroll to be readable.
- Links in text use `text-link`. Menu items and buttons are in Title Case, headings in sentence case. Every control is 44px on a phone, works by Tab and needs no hover.
- Contact puts the number, email and both offices with directions first, then one ruled row for each reason to get in touch. It has no harbor chart: the Harbors menu opens one there.
- Hiring gets no closing band on inner pages. Home and Contact each keep one compact line.
- Check the header at 1024, 1280 and 1440, and check that a jump to any section lands clear of it.

## The built page

- `npm run build` puts the whole stylesheet inside `dist/index.html` (`inlineStyles` in `vite.config.js`), so the heading paints before any other file arrives. No CSS file is served.
- `scripts/PrerenderService.js` then renders each path in `SITE_ROUTES` into a copy of that `index.html`: `about/index.html`, `careers/index.html` and so on, plus `404.html`. Each holds its own head and text without JavaScript. The app replaces the content when it starts.
- Vercel serves `about/index.html` at `/about` and answers any address with no file with `404.html` and status 404. Never add a rewrite to `index.html`: every address would answer 200 with the home page.
- `public/google7115d80a1dbe2d1c.html` proves to Google Search Console who owns the site. Keep its name and its one line, and never turn on `cleanUrls`, which would redirect it.
- A page renders once with no browser, so its first render must not read `window` or `document`. Give `useSyncExternalStore` a server value.
- `SEO` is the one place a page's title, description, canonical and structured data come from. `index.html` holds only the marks they replace.
- The application's built copy is `inert` until the app starts, so nothing typed early is lost or sent in the address.
- The site sends no Content-Security-Policy. One added in `vercel.json` or `middleware.js` must allow the inline styles and the inline scripts in `index.html`, or every page loads unstyled.

## What the copy may say

- 1999 is when the family concrete company was founded. Never give it, or any count of years, as time spent in the harbors.
- The chart shows where the harbors are and the water they sit on: inland rivers, the Gulf coast and the Great Lakes. Never say the company sails a given route or hires boats out on the Great Lakes.
- Never name an owner for the towboat in the photograph.
- Never invent a boat, size, rate of pay, customer or harbor photograph.
- Keep Mike Hollingshead's quote and title word for word.

## The header

- Harbors opens a smaller chart on every page but home. Home has the full chart, so there the item leads to it, never marked as the current page, and the phone menu shows only the list. Never put two harbor charts on screen together.
- `harborPath` in `HarborLinkUtility.js` is the home page with a harbor already chosen. `HarborList` is the one list of harbors; both charts use it.

## The application

- A new field goes in four places: its input in the section under `src/views/careers/parts/`, its label and starting value in `ApplicationFormConstants.js`, its rule in `ApplicationValidationUtility.js`, and `SUMMARY_SECTIONS` in `ApplicationConstants.js`. One left out of `SUMMARY_SECTIONS` is never emailed.
- A new employer field goes in `EmployerBlock.jsx`, `EMPLOYER_FIELDS` in `ApplicationConstants.js`, and `EMPLOYER_REQUIRED` in `ApplicationValidationUtility.js`.
- Never reload the page while the application is open: the answers and the resume are held only in the page. `LazyHarborChart` therefore loads its chart without `withBuildRefresh`.
- `api/apply.js` builds an email from the answers and sends it, resume attached, through Resend. It stores nothing.
- Never log the payload: it carries an SSN and date of birth.
- Keep errors shown to the applicant vague when the fault is on the server.
- Resumes are capped at 3 MB, checked on the server against the base64 length.
- A hidden honeypot field catches bots.

## Running the form locally

`npm run dev` does not serve `api/`. Test the form with `vercel dev`, with these in `.env`:

| Variable         | What it is                                                |
| :--------------- | :-------------------------------------------------------- |
| `RESEND_API_KEY` | Resend API key                                            |
| `CAREERS_INBOX`  | Where applications go (comma-separated for more than one) |
| `CAREERS_FROM`   | From address, on a domain verified with Resend            |

## The chart

- `src/constants/harbors/WaterwayConstants.json` holds the coast, rivers, routes and each harbor's place on the home page chart, all in one projection. A harbor needs an entry there with the same `name` as in `HarborConstants.json`; without one it is listed but not charted.
- `lanes` in the same file are the open-water links across the Great Lakes, drawn dashed.
- `ChartLabelConstants.js` sets how far the chart moves in on each harbor, which names go down first and the sides each name prefers. A name with no clear room is left off; the list beside the chart always has all of them.
- `LazyHarborChart` loads the chart and its map data as one file after the first paint. Use it, never `HarborChart` itself, or the map data joins the page's own file and holds up the heading.
- `PAGE_MODULES` and `PAGE_PICTURES` in `vite.config.js` name what each path preloads; home is in the main bundle. A new page needs a line there and in `src/services/loading/PageLoadService.js`; a new first picture needs one there.
- `waterway` in `HarborConstants.json` darkens every route whose name it contains.

- To rebuild `WaterwayConstants.json` after a harbor is added or moved, run `node scripts/WaterwayService.js <cache folder>` with a cache folder outside the repo; it downloads about 60 MB. It draws from the Army Corps' National Waterway Network and Natural Earth, both free to use. The Lake Erie lane is drawn by hand in the script.

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format:check
```
