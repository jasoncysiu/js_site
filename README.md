# Jason Siu's site

Next.js, in four languages.

- `npm run dev` shows the site at http://localhost:3000 and updates as you edit
- `npm run build` makes the final version and stops if a translation is missing

| To change | Edit |
|---|---|
| Links | `content/site.ts` |
| Posts | nothing: the three newest come from Substack, checked at most once an hour |
| Text | `content/en.tsx`, `zh-hans.tsx`, `zh-hant.tsx`, `it.tsx` |
| Companies and icons | `components/company.tsx`, icons in `content/logos/` |
| Photos | save as `public/photos/me.jpg` and `01.jpg` to `09.jpg` |
| Photo descriptions | `app/[lang]/photos/page.tsx` |
| Colours and spacing | `styles/` |
