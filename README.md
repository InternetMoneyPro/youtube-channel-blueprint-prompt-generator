# YouTube Channel Blueprint Prompt Generator

An interactive **Prompt Maker** that builds a complete, ready-to-paste **NotebookLM**
prompt for launching a **faceless YouTube channel**.

Answer 7 quick questions and the app assembles a structured prompt that turns
NotebookLM into your *Faceless YouTube Channel Strategist & Launch Coach* — walking you
step-by-step through channel name, sub-niche, video style, logo, first video, thumbnail,
monetisation deep-dive, a full channel blueprint, and your first video script.

> Inspired by (and a re-scoped rebuild of) the Prompt Maker on DigitalMaker.ai —
> stripped down to the single NotebookLM → Faceless YouTube Channel path.
> The author owns the intellectual property rights to the original application.

## The flow

1. **Select Tool** → NotebookLM (the only tool in this build)
2. **Product type** → Faceless YouTube Channel (locked)
3. **Experience level** → Beginner / Intermediate / Advanced
4. **Niche** → Finance, Self Improvement, Tech & AI, Health, Cooking, Education, Gaming, Travel, Social Media, or your own
5. **Channel topic** → free text
6. **Channel name** → already have one, or get AI suggestions
7. **Monetisation** → multi-select (AdSense, Affiliate, Sponsorships, Digital Products, Courses, Merch, Memberships)
8. **Upload frequency** → Daily through Monthly
9. **Generate Prompt** → copy the full prompt or save it as `.txt`

The generated output has two sections, mirroring the original:

- **Section 1 — User Answers**: your quiz answers as context.
- **Section 2 — System Prompt**: a 10-step interactive blueprint script that runs
  one question at a time and waits for you to type `NEXT`.

## How to use the prompt

1. Click **Copy Full Prompt**.
2. Open a new Notebook in [NotebookLM](https://notebooklm.google.com/).
3. Paste it into the source box.
4. NotebookLM generates your channel blueprint, step by step.

## Tech stack

- **React** + **Vite**
- **Tailwind CSS** (premium dark mode: navy `#020617`, indigo `#4f46e5`)
- **Framer Motion** (step + sidebar transitions)
- **Lucide React** (icons)

## Local development

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and
publishes `/dist` to **GitHub Pages**. The Vite `base` is set to the repo name so asset
paths resolve correctly on the project Pages URL.
