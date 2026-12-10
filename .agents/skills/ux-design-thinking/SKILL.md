---
name: ux-design-thinking
description: Plan or review NITRO page layouts, sections, visual hierarchy, typography, product cards, responsive behavior and interaction states before frontend implementation.
---

# NITRO design decisions

Read the brief, inspect the actual assets and check the tokens in `src/app/globals.css`. For new pages or sections, sketch the reading order, alignment, mobile changes and motion intent before coding. For a small edit, focus on the affected relationship. Use the [frontend skill](../senior-frontend/SKILL.md) for implementation.

## Hierarchy

- Lead with the product. For the full hero, layer a transparent can over a giant italic NITRO wordmark. Give the product a subtle contact shadow and a restrained radial lift. Keep navigation, supporting copy and social links quiet.
- When product artwork is available, keep its proportions and reserve space for it. Use one accessible heading even if the letters are split for animation.
- A typical desktop hero has navigation above the product, then supporting copy on the left, actions in the center and socials on the right. Stack these on mobile, with full-width actions. Collapse navigation while the links still fit. Cap the frame at 1440px on wide screens.
- Use lime for the main action, brand or focus. White carries reading text and secondary actions. Keep surfaces near black and corners sharp. Avoid competing accents, random lightning graphics and decorative glass effects.
- Use italic Exo 2 for bold display text and Inter for reading and controls. Group closely related elements with smaller gaps. See [type](../senior-frontend/references/typography.md) and [layout](../senior-frontend/references/spacing-grid-cards.md).

## Content and states

- Choose sections for the requested flow. Flavours, nutrition, gallery, social proof and checkout are possibilities. Confirm assets, product details and destinations before publishing them. Treat example claims, prices and quotes as unverified.
- Use short, consistent action labels. Correct “Galleru” to “Gallery”, omit placeholder copy and ignore the thin red export edge in the reference.
- Design focus, hover, press, disabled, loading, error, empty and unavailable states where relevant. Provide a recovery action for errors. Pair color with text or another cue.
- Prioritize a clear primary action if the flow has one. Make touch targets at least 44px. Check contrast at 4.5:1 for normal text and 3:1 for large type. Plan a static [reduced-motion version](../senior-frontend/references/animation.md).

## Review

Check 375, 768, 1280 and 1536px. Is the product recognizable at a glance? Can someone find and operate the intended action by keyboard? Check cropping, wrap, reading order and overflow. Remove any treatment that competes with the focal point.
