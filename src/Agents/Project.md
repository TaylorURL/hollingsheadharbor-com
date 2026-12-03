# Project

Website for Hollingshead Harbor: React on Vite, served by Vercel, with Vercel functions in `api/`.

## Data

- Jobs, equipment and harbors are JSON in `src/constants/careers/`, `src/constants/equipment/` and `src/constants/harbors/`. Add a job, boat or harbor there; it needs no code change.

## The application

- Describe each section and field once, in `src/constants/applications/ApplicationConstants.js`. The form renders from it, the client validator checks against it, and the email walks it in the same order.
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

## The map

`npm run map` redraws `src/constants/harbors/ServiceMapConstants.json` from Census Bureau outlines (us-atlas) and `HarborConstants.json`, on the same projection the illustrations use. It downloads the atlas each run; commit only the output. Rerun it after editing `HarborConstants.json`.

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format:check
```
