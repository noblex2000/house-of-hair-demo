# The House of Hair: unisex salon demo website

A static site (HTML, CSS, JavaScript). Double-click `index.html` to open it. No install or build step.

## Files

| Path | What it holds |
|---|---|
| `index.html` | All page text, services, prices, gallery, reviews, SEO tags |
| `js/config.js` | Name, phone, address, hours, Instagram, maps destination |
| `js/main.js` | Menu, scroll effects, gallery viewer |
| `css/styles.css` | Design. Colours and fonts are variables at the top |
| `assets/` | Photos (WebP, several sizes) and fonts |

## Adapting it for a client

1. Edit `js/config.js`.
2. In `index.html`, update:
   - `<title>`, the description and the `og:` tags
   - the about text, services and prices
   - the fallback contact details in the Contact section, so search engines and visitors without JavaScript see the right ones
   - the "HH" monogram (also in `assets/images/favicon.svg`) and `og-image.jpg`
3. Replace the photos with the client's own. Keep the filenames, or update the `src`, `srcset` and `alt` text.
4. **Delete the demonstration testimonials**, or replace them with genuine reviews the client has permission to publish. Never present the samples as real.
5. Remove the "Sample prices" note and the demo notice in the footer.

## Before going live

- Use the full web address in `og:image`.
- Add `LocalBusiness` structured data using the real details, plus a `sitemap.xml`.
- Test the directions and phone links on a real phone.
- Fictional demo hosted publicly? Uncomment the `noindex` line in `index.html`.

## Photo and font credits

Photos are listed as CC0 / public domain (found through [Openverse](https://openverse.org)). No credit is required.

| Site files | Source |
|---|---|
| `hero-*`, `og-image` | Wikimedia Commons: "Woman red hair looking at sky (Unsplash)" |
| `about-*` | Wikimedia Commons: "Braided Hair (Unsplash)" |
| `long-layers*` | Wikimedia Commons: "Long-haired woman laughing (Unsplash)" |
| `updo*` | Wikimedia Commons: "French Braid (Unsplash)" |
| `balayage*` | Wikimedia Commons: "Ombre Hair (Unsplash)" |
| `curls*` | Wikimedia Commons: "Woman with purple curly hair (Unsplash)" |
| `colour*` | rawpixel, Openverse ID `69b9a1ea-3b52-4678-ac52-7171c225746d` |
| `bridal*` | rawpixel: "Hairdresser fixing bride's hair" |
| `mens-textured*` | Wikimedia Commons: "Barbershop In Iran - Barber, Hairdresser 09" |
| `mens-short*` | StockSnap `O6KYUCUFY4` |

The photos were cropped, lightened and warmed to match the palette.

CC0 covers copyright, not the consent of the people pictured. These are fine for a demo. For a client's live site, use photos of their own salon, taken with permission.

Fonts: Cormorant Garamond and Jost, both under the SIL Open Font Licence.
