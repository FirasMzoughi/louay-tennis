# Louay Mzoughi: tennis coach website

Next.js + TypeScript, four pages, exports as a static site.

## Run it
Needs Node.js 20.9 or newer.

    npm install
    npm run dev        # open http://localhost:3000

## Before publishing
1. In `app/site.ts`, add the WhatsApp number, email, LinkedIn, Instagram and Facebook addresses.
2. Check with Louay that the lessons and descriptions are correct. They are drafts.
3. Replace `public/louay.jpg` with an original photo (the current one is cropped from a screenshot).

## Publish
`npm run build` creates the `out/` folder. Upload it to any static host,
or import the project into Vercel.
