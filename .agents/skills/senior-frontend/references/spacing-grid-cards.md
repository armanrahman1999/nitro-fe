# NITRO spacing, grids and cards

Use the Tailwind spacing steps 1, 2, 3, 4, 6, 8, 12, 16, 24 and 32 for 4–128px. Let the parent set gaps. Keep groups farther apart than their contents.

- Use 8px between icons and labels, 8–16px for a heading and its copy, 12–16px between actions, 16–24px within cards, 32–48px between groups and 48–64px before a section’s content.
- `container-nitro` centers a 1440px frame with 20/32/48px gutters. `section-y` provides 64/96/128px block padding at base, md and xl. Account for adjacent sections when combining padding.
- Use `grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 lg:grid-cols-12` when alignment needs a full grid. Common desktop spans are 6/6, 8/4 and 4/4/4. Stack content in reading order on narrow screens.
- Place a desktop logo and action around centered navigation. Use a compact mobile menu when links crowd. The hero bottom row can use `md:grid-cols-[1fr_auto_1fr]` if content fits. Stack or wrap it earlier when necessary.
- Flavours can use `grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4`. If the brief calls for a featured product, give it more space. For horizontal snap scrolling, support keyboard access and keep overflow inside the list.
- For a gallery, consider alternating 7/5 and 5/7 spans with one full-width image. Keep intentional crops and reserve image aspect ratios.

## Product card

Use a dark `bg-card` surface, `border-border`, sharp corners and 16/24px padding. A 4:5 media area, name, short descriptor, price and one action form a typical product card. Align actions using a flex column and `mt-auto`. Avoid truncating essential information.

Use focus-visible styling and a real link for navigation. Keep separate actions outside the link. On hover the border can turn lime and the can can lift 6px and tilt 4° over 250ms. Disable movement for reduced motion. Keep skeleton dimensions stable and show availability in words.
