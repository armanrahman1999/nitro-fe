# NITRO typography

Use the variables from the root layout. The Tailwind theme in `src/app/globals.css` owns the scale. Change it there to keep every section in sync.

- Exo 2 italic at 800 or 900 carries the wordmark, headings and large product numbers. Use `font-display italic font-black uppercase text-wordmark` for the wordmark. The fluid wordmark uses 0.85 leading and tight tracking. Check italic overhang on phones.
- Use `text-h1` and `text-h2` with balanced wrapping and tight leading. Keep heading rank semantic even when visual sizes differ. A smaller display heading can use `text-2xl` with tight leading.
- Inter at 400, 500 or 600 carries paragraphs, nav, buttons, labels and form fields. Body text is 1rem with 1.6 leading. Use `text-lg` for introductions, `text-sm` for supporting text and `text-label` with uppercase tracking for short labels.
- Keep paragraphs in sentence case, usually 45–70 characters per line. A hero caption can be shorter. Favor `max-w-prose` and pretty wrapping. Avoid orphan words and random highlights in headings.
- Limit a card to three sizes. Use `text-muted-foreground` on dark surfaces, check the resulting contrast and align comparable numeric data with `tabular-nums`.
