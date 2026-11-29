# Niyamah Tech Operations Design System

The source of truth for how the Niyamah Tech Operations website looks. Read this before changing or adding UI.

## Direction

Clean, confident and premium, after the agency look of designmonks.co: neutral pages with white cards, one strong brand
surface, short headings with one emphasised word, and real work on show. The brand is the logo's two greens: the bright
`#3CB371` for buttons and accents, and the deep `#1F5E3D` fading to green-black `#0A2418` for the strong surfaces (hero,
page banners, closing panel, footer). The logo's honeydew `#F0FFF0` is only a tint. The site opens in light mode.

## Size and alignment

- The public site shows at 110% from 768px up, through `zoom` on `.site-zoom`, on screens at least 512px tall. Phones stay at 100%, held sideways too. Admin is not zoomed.
- Viewport units are multiplied by the zoom, so anything sized from the screen divides by it: `calc(100svh / var(--page-zoom))`.
- Header, cards and banners share the `container-page` edges. A box with a border or background goes inside `container-page`, never on it, because its padding would push the box past those edges.
- **One vertical rhythm:** `--section-space` (72px on phones and tablets, 96px from 1024px up) is the only space between sections, on every page. Use `section-y`, or `section-b` when the section above has the same background. `flush-light` and `flush-dark` drop the top space when backgrounds match in only one theme.
- **One gap:** cards side by side use `gap-5` (20px). A section heading sits `mt-12` above its content.
- **Phones:** content sits on the 20px gutter of `container-page`; only full-bleed bands and sideways rows reach the edges.
  Cards have 20px inside (`p-5`), larger panels and articles 24px (`p-6`). Inline-flex labels above headings make an extra
  line box; use `flex w-fit` so the space above stays exactly `--section-space`.

## Header

Fixed to the top of the screen, with a spacer holding its place in the page. Keep it `fixed`, not `sticky`: the owner saw the sticky header slip up and get cut off while scrolling.

Below 1280px the menu button opens a panel that slides in from the right (`menu-drawer` in globals.css) over a dimmed
page. It has a rounded inner edge and a soft glow of the brand colour behind its top corner, drawn as a gradient.
No blur filters in or behind the panel: phones recompute them on every frame, which made the slide stutter. Logo and a
round close button on top, then a small "Menu" label and the links in large type, each numbered (01, 02…, Bangla digits in
Bangla) with a hairline between them and a small arrow; the current page is green with a dot instead of the arrow. At the
foot, kept within the thumb's reach: "Get in touch" with the email, phone and up to three social icons, then the meeting
button in the same pill-with-black-circle style as the desktop button. The label, links and foot rise in one after another.
Letter-spaced capitals are English only, as spacing breaks up Bengali letters. The page underneath does not scroll; Escape, a tap on the dimmed
page or a link closes it, and focus returns to the menu button. With reduced motion the panel appears without sliding.

## Footer

Phones: the about text across the top, Quick Links and Company side by side, then Services across the width. From 1024px,
four columns. The Company column keeps to four links (the brand, Insights, the team, the privacy policy); policy pages are
linked along the bottom line instead. Under the social links, a quiet "Registered business" card holds the registration
numbers: a small accent heading with a check badge, then one row each for the trade license (landmark icon) and the
Digital Business ID (fingerprint icon), split by hairlines. Each row has its icon in a brand-tint circle, the label in the
footer's text colour and the number in semibold figures. Rows without a number are left out.

## Homepage hero

The deep brand green in both themes (`.hero-sky`): `--brand-deep` to `--brand-ink`, a light of the brand colour behind the
heading and a fine dot grid that fades towards the edges. It pins the light-on-green tokens (`on-brand`, with
`data-theme="dark"` so the white logo and `dark:` styles apply), and so does the header while it sits over the hero. One primary button and a short description: one centred paragraph, at most 42rem wide, with its lines evened out
(`text-wrap: balance`), so a long description reads as two or three lines of similar length, never one very wide line. The header sits on the hero's background until the page scrolls.

**By default the hero has no image**, only the gradient above: the owner wants it simple. Admins can upload a background under **Hero Background**; the first visible one is shown, under a veil in the theme's colour (`.hero-media::after`), thicker behind the heading and solid at the foot so the image fades into the page, drifting very slowly. Hiding or deleting every background brings the gradient back.

## Light mode section colours

Neutral `#FAFAFA` pages with white cards; honeydew only where a section needs a tint. Buttons and accents are brand green in every section.

| Section | Background |
| --- | --- |
| Hero | Deep brand green with a dot grid, in both themes |
| Client Trust | Project mosaic on black, logos on white in flat grey |
| Customer Problems | Honeydew fading to the page grey |
| Services, Delivery Stories, Process, Pricing | White |
| Business Outcomes | Honeydew (`surface-2`) rounded card on the page grey |
| Featured Projects | Title on the page grey, cards on `brand-ink` |
| Testimonials | Title on the page grey, reviews on honeydew (`surface-2`) |
| FAQs | Page grey with a soft green glow |
| Final Inquiry and footer | Page grey with the brand-green panel; the footer is `band-brand` |
| Page banners | `band-brand` card, 28px corners |

Client logos in the Client Trust row are drawn in one colour, so they need a transparent background.

## Colour

Tokens live in `src/app/globals.css` as CSS variables and are exposed to Tailwind (`bg-surface`, `text-muted`, and so on).

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `bg` | `#06110B` | `#FAFAFA` | Page |
| `surface` | `#0C1A12` | `#FFFFFF` | Cards, alternate sections |
| `surface-2` | `#12261A` | `#F0FFF0` | Tinted sections, chips, image backdrops |
| `fg` | `#F5F7F6` | `#0A0A0A` | Text |
| `muted` | `#9FB0A6` | `#525252` | Secondary text |
| `line` | white 10% | `#E5E5E5` | Hairlines |
| `primary` | `#3CB371` | `#3CB371` | Button backgrounds and card borders |
| `on-primary` | `#050507` | `#050507` | Text on `primary`: white reads at only 2.7:1 on this green, so it is ink |
| `primary-hover` | `#32955E` | `#32955E` | Button hover |
| `accent` | `#8AD1AA` | `#2A7E50` | Coloured text and icons |
| `brand-deep` | `#1F5E3D` | `#1F5E3D` | Top of the strong brand surfaces |
| `brand-ink` | `#0A2418` | `#0A2418` | Bottom of the strong brand surfaces, dark bands |
| `tint` | green 16% | green 12% | Chips and selected states |

- Never use `primary` as text on dark surfaces: use `accent`, which keeps its contrast in both themes.
- **The brand colour can change.** An admin picks one colour under Brand; `lib/brandColors.ts` derives `--primary-hover`, `--accent-dark`, `--accent-light` (stepped until they reach 4.5 contrast) `--on-primary` (white when it reaches 4.5 on the colour, otherwise ink), and `--brand-deep` / `--brand-ink` (the colour darkened 48% and 83%), and `BrandStyle` writes them on `:root`. Never write the green as a literal, and write text on it as `text-on-primary`, never `text-white`: use `var(--primary)`, `var(--accent)`, `var(--accent-dark)` on always-dark cards, and `color-mix(in srgb, var(--primary) N%, transparent)` for tints and glows.
- Logos and the site name come from Brand too (`getBrand`), so components take them as props instead of hard-coding `/images/brand/…`.
- Green `#25D366` is for WhatsApp only. Amber is for review stars only.
- `.band-dark` keeps a section dark in both themes by pinning the dark tokens (Featured Projects, project mosaic, Technologies).
- `band-brand` is the strong brand surface (gradient, glow and dot grid) with light-on-green tokens: page banners and the
  footer. `on-brand` gives the same tokens without the background (the hero and the header over it). Put
  `data-theme="dark"` on the same element so the white logo and `dark:` styles apply inside.

## Type

- English: Red Hat Display for headings (`--font-heading`, set on h1 to h3) and Outfit for text (`--font`). Bangla: Hind
  Siliguri. The Latin face comes first in each stack, so Latin words on Bangla pages keep it and Bengali letters fall
  through to Hind Siliguri.
- One word of a heading may be written in `<i>` in the text (the dictionaries, Website Text): it shows in Playfair Display
  italic (`--font-accent`), as in "Build <i>Trust</i>". Keep it to one word or short phrase per heading. Bengali has no
  italics, so on Bangla pages the word takes the accent colour instead. Bangla digits use Noto Sans Bengali (`public/fonts`), because Hind Siliguri's ১ reads as a cut-off character. Weights 400 to 700.
- Bangla gets zero letter-spacing and taller line-height, because negative tracking breaks conjuncts.
  Never add `tracking-*` to text that can be Bangla without scoping it to `[&:lang(en)]`.
- Section headings: weight 500 at 44px on desktop. Delivery Stories alone uses semibold uppercase as a deliberate change of pace.

## Shape and depth

- Radius: 12 to 16px for tiles, 24px for cards, 32px for large panels, full for pills and icon buttons.
- Separate with hairlines and tone first. `shadow-soft` is reserved for floating or highlighted items.

## Components

- **Buttons:** every button has a `primary` background with white text, including icon buttons and header controls. Exceptions: the green WhatsApp button, and controls that show a state (carousel dots, the pages you are not on in pagination, assistant choices), where only the selected one is solid.
- **Primary button:** pill with the black arrow circle. Use one per view.
- **Technology cards:** a 1px `primary` border.
- **Client logos:** full-colour logos on white tiles, in a row that moves right to left.
- **Project mosaic:** no border, no movement and no text on hover, only the images.
- **Image cards:** service, product, case study, team, project, review and delivery cards share one look, taken from the client's reference: a large image, 24px corners, and text on a dark gradient at the bottom in both themes. Cards with more text use `imageCardClass` and `imageCardBodyClass`. They have no border at rest and a light `primary/40` one on hover, and images do not zoom. Project cards keep a `primary` border, using `ProjectCard`. Review cards have a glass play button that turns brand purple on hover. On the Reviews page the client's name and company sit under each card instead, so screenshots of messages stay readable, and short last rows are centred.
- **Filter chips (`FilterChips`, Portfolio and Case Studies):** pill links, the selected one solid brand green. On phones one row that scrolls sideways from
  edge to edge, starting on the page's 20px gutter so it lines up with the cards; from 640px the chips wrap and centre. Case
  study chips show the part of the category that differs ("Travel", not "Travel Website Development").
- **FAQs:** an arrow points right while a question is closed and turns down when it opens.
- **Project carousel:** three equal cards on desktop, two on tablet, one on phones. One card every 2 seconds, right to left. Under a hairline: Explore More Portfolio on the left, linking to `/project`, and the two arrows on the right. No counter, progress line or dots. The navy band has a soft purple light at the top and a faint fading grid (`.projects-band`).
- **Outcome cards:** admin-managed cards above Customer Reviews. From 1024px they stick under the header and pile up, each stopping 56px lower so its small label stays visible, while the one beneath settles back a little. The step shrinks on short screens so the top card always fits. On smaller screens they are ordinary cards with a scroll reveal, because a stuck card taller than the screen could not be read.
- **Delivery Stories:** photo cards with the text over the image, in a row that moves right to left across the full width, with no numbers. Admins add as many as they like; the row repeats them to fill wide screens and keeps the same speed per card. Each photo drifts inside its card as the page scrolls. Scroll-driven photos need `overflow-clip` on the card, because `overflow-hidden` would become their timeline.
- **Eyebrow chip:** tinted pill with a dot, above section headings.
- **Pricing page (`/pricing`):** the banner, the light pricing cards, then a band that stays dark in both themes (`pricing-night`): a dashed strip of what every project includes, a panel with a gradient hairline border and a soft brand glow holding the steps after booking (`pricing-panel`, `pricing-step` with a short brand line on top), and a glass card with the other services in four columns (`pricing-glass`). The page ends with the inquiry section. The lists are edited under Pricing Page in the admin panel; headings under Website Text.
- **Taka on the Bangla site:** prices are entered in dollars; with "Prices In Taka" on (Contact & Links), the Bangla pricing cards and products show ৳ first, at the admin's rate, rounded to the chosen step, in Bangla digits with lakh grouping (৳২,৪৩,৯০০).
- **Pricing plans:** three plans (Free, Starter, Enterprise), laid out after the client's ChatGPT reference: name and badge, tagline, price with a small symbol and an optional label beside it, a full-width pill button, a hairline, ticked features, and an optional note at the foot. Cards have 24px corners and the standard `gap-5`, and all line up. The highlighted plan stands out through colour only: a lavender fill, `primary` border and ring, filled ticks and a brand glow. The label, button text, features and note are set per plan in the admin panel.
- **Pricing buttons:** `plan-btn` lifts the button, passes a light across it and slides in an arrow on hover and keyboard focus.
- **Final Inquiry:** a dark panel with 32px corners inside `container-page`, in both themes, after the client's Revilo reference: two curved lines of green light rising from the lower corners, a short glowing line at the top, and glass buttons. It has the normal section space above and below.
- **Header and footer content** comes from the admin's Menu & Footer screen: menu links, the header button's link, both footer link columns, social links (icons from Simple Icons; LinkedIn is drawn as its letters because that set dropped it) and any number of offices. The copyright year is the current year.
- **Footer:** flat background with no gradients and no cards. Brand and links on top, a contact row under a hairline, the name faintly across the full width in its own band so it never runs behind content, then the copyright, Privacy Policy and Crafted in Dhaka & Rome on the left, clear of the WhatsApp button. Text is `fg/85` (`white/85` in dark mode), brighter than `muted`, and links turn pure white on hover in dark mode and the full brand purple `primary` in light mode.
- **Problems picture:** the right side of the Problems card is one picture in a thin glass frame (`border-white/10`, 1.5rem corners, a soft drop shadow), cropped to 3:2. The admin sets it under Contact & Links; its description is Website Text → Problems → Image Alt.
- **Footer wordmark:** the large site name is a light tint of the brand colour, strongest at the top and fading into the footer. On the dark footer the colour is mixed with white first, so it reads as a soft glow; on the cream footer it is lighter still.

## Motion

- Scroll reveals use CSS view timelines; unsupported browsers just show content.
- Animate `transform` and `opacity` only. Always name transition properties; never use `transition: all`.
- **Smooth on phones.** Entrance and reveal animations set only their `from` frame and fill `backwards`, so the GPU layer is freed once they end; `both` kept every animated word on a layer of its own. Moving rows, the carousel and the hero drift pause off screen (`useOffscreen`). The ends of moving rows fade with gradient overlays in the section colour (`.fade-edges`), never `mask-image`, which is slow over moving content. No scroll-driven animation inside a moving row, and no `backdrop-filter` below desktop sizes. Check with the layer count: the homepage drew 173 layers before this and about 50 after.
- Everything respects `prefers-reduced-motion`: moving rows stand still and wrap, and the carousel stops.
- **No pause buttons**, by the owner's choice. Moving rows stop under the mouse and can be dragged (`DraggableMarquee`); the carousel stops on hover and keyboard focus.

## Content rules

- All copy lives in `src/i18n/en.ts` and `bn.ts`, or in the database as `{ en, bn }`. No hardcoded strings in components.
- Use real client names and work. Never invent testimonials, metrics or logos.
- English headings and buttons use Title Case. Format numbers and prices with `Intl` through `src/lib/format.ts`.

## Admin panel

Always dark. All measurements come from `components/admin/ui.tsx`, so screens line up: cards `gap-5` apart with `p-6 sm:p-7` inside, page blocks `mt-8` apart, list rows `px-5 py-4`, controls at least 40px tall. Cards answer hover with an `accent/50` border and a lighter fill; rows with a faint fill. Use `PageHeader`, `SaveBar` and `EmptyState` on any new screen. Forms stay `max-w-4xl`; lists and the dashboard use the full `max-w-6xl`.

What admins can change: the record lists in `lib/admin/resources.ts`, every built-in sentence under Website Text (`lib/siteText.ts`, stored as overrides by dictionary path), and contact details, links and section photos under Contact & Links. Public server code reads text through `getSiteDictionary`, not `getDictionary`, or admin edits will not show.

New content sections must be added to `ALLOWED_RESOURCES` in the admin proxy, and to `TRACKED` in the API's `activityTrail` so they appear in the Activity Log.
