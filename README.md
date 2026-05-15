# OFX Steve Portfolio

A refined static portfolio built with plain `HTML`, `CSS`, and `JavaScript`.

## Run locally

```bash
python3 -m http.server 5500
```

Open `http://127.0.0.1:5500`.

## Customize next

- Replace `assets/profile.webp` with your real portrait.
- Replace `assets/ofx-steve-cv.pdf` with your latest CV.
- Update `PROFILE.email` and `PROFILE.socials` in `script.js`.
- Replace the sample `projects` array in `script.js` with your real case studies, links, and outcomes.
- Adjust hero/about copy in `index.html` so it matches your real niche, experience, and strengths.

## Contact form on Vercel

The form now submits to a real Vercel serverless function at `api/contact.mjs`.

To make it work after deployment:

- Create a free [Resend](https://resend.com) account and generate an API key.
- In Vercel project settings, add `RESEND_API_KEY` as an environment variable.
- Optional: add `CONTACT_FROM_EMAIL` if you want a custom sender.
  Use a verified sender/domain in Resend.
  If you skip it, the function falls back to `Portfolio Contact <onboarding@resend.dev>`.

Messages are sent to `supportstetech@gmail.com`.

## Best upgrade after this

The biggest jump from good to top-tier will come from adding:

- real project screenshots instead of placeholders
- real live/demo links
- measurable outcomes for each project
- your actual brand voice, client niche, and contact details
# portofolio
