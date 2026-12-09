# Kashmir Handicrafts Pahalgam

First design preview: a cinematic Kashmir opening, a scroll-driven runway built from the supplied RunwayLookbook component, and an interactive textile rail built from the supplied ClothingRailHero component.

## Run locally

```sh
npm install
npm run dev
```

Production build: `npm run build`. TypeScript check: `npm run check`.

React 19, TypeScript, Vite, Tailwind CSS 4, GSAP. Reusable components are in `src/components/ui`; the supplied components are retained with integration changes for the shared navigation, product actions and missing back-view photography.

## Imagery

The built-in image generation tool created the model cutouts, hanging wrap concepts, side/back contact sheets, Kashmir editorial imagery, Chinar wallpapers in landscape/portrait/wide formats, and the collection atelier backdrop. Original PNGs are in the adjacent `generated-images` folder. Website WebP copies preserve transparency and are in `public/images`. The public product galleries use generated Front, Side and Back studio views. Phone photographs are not shown in the gallery.

The model images are generated interpretations of the supplied garments. Motif counts, fine embroidery and colours need the owner's visual approval. The shawl rail uses concept textiles inferred from the visible background textile and suit dupattas; these are not confirmed shawl stock. Dedicated front/back/side shawl photographs are still required. Generated side and rear angles infer unseen construction and embroidery; they need owner review before being used as accurate product documentation.

## Preview functionality

Category menus, mobile menu, collection search, category and colour filters, alphabetical sorting, product detail panels, preferred size, wishlist, and an enquiry bag saved locally in the browser. No payment, customer account or order submission is enabled. Currency selection is for the enquiry context; prices are on request. Delivery, returns, contact and tracking information are explicitly pending shop details.

## Design and validation

Art direction follows the requested cinematic Kashmir imagery, parallax and supplied rail/runway references. Walnut and ivory are used to complement the photographed red, navy and saffron embroidery. Cormorant Garamond carries the serif homepage title; Manrope carries the navigation and shop UI. The custom KH-Chinar vector monogram uses a Chinar leaf as the K's upper arm and responds on hover.

The generic design-skill gate flags this requested design because it disallows pinned runways, 3D textile rotation, repeated product images, full-bleed imagery and nonuniform section lengths. These requested features are retained. Concrete issues such as tablet navigation wrapping, motion-button tap size, focus contrast and missing menu state were fixed. See `validation.txt` for the final verification status.

Private hosting upload was blocked by automatic approval review. No source or image upload to hosting was completed. Explicit owner approval is needed before transferring the included product photos and generated assets to ChatGPT Sites.

## WhatsApp connection

Copy .env.example to .env.local and set VITE_WHATSAPP_NUMBER to the shop's international number (digits only). Set VITE_PUBLIC_SITE_URL after public deployment. The enquiry includes article, colour, size, quantity, note, product URL and image URL. Localhost URLs are deliberately omitted. Native image sharing and downloads are available; a wa.me link cannot attach an image file automatically. The number remains empty until the owner provides it.

## Current verification

TypeScript and production build passed. All 27 front/side/back gallery WebP assets were decoded and verified to preserve transparency. Thirteen order-message and cart-validation checks passed. The search → size validation → quantity → bag → WhatsApp enquiry → remove-item flow was exercised in the live browser. Wide-desktop, phone homepage and product-gallery screenshots were inspected.

The Our Kashmir section is a viewport-height four-photo bento gallery with the supplied scroll transformation curves. Each tile opens a full-frame story viewer with previous/next controls, keyboard navigation, focus management and image credits. The photos document Kashmir; they are not presented as this shop's staff or workshop. See PHOTO-CREDITS.md for the source and license of each image.

Craftsmanship is a separate viewport-height section with four original animated SVG scenes: fibre gathering, spinning, weaving, and embroidery/finishing. Each selected scene loops and restarts when changed or when the section re-enters view; off-screen animations pause. Playback, replay and keyboard-operated chapter tabs are included. Reduced-motion preferences show still illustrations. The sequence describes traditional pashmina craft, without claiming a fibre composition for the shop's products.

The new photo viewer, next-photo action, all four craft chapter controls, pause and resume were checked in the live Chrome window. Phone gallery and craft screenshots were checked at 390×844; initial-anchor scrolling was corrected to avoid applying the header offset twice.

## Navigation, shawl ordering and fit guide

The walnut-and-ivory navigation includes product previews, category links, colour shortcuts, search suggestions and a native mobile menu dialog. Search can start with a colour or article query from the navigation. The shawl rail now links each wrap to its full product gallery and bag flow; shawls use One size, while the runway remains the six apparel looks.

Each apparel product offers a compact fit dialog with separate Fit, Chart and How to measure views. The photo-based measuring demo explains bust, waist and hip measurements. Optional height flags length checks; weight is context only and does not determine the result. Measurements are held in component state, not persisted or sent. A suggested size can be applied to the product picker.

The chart in `src/fit.ts` is explicitly a provisional body-reference chart, not a universal Indian standard or verified garment dimensions. Replace it with the shop's confirmed sizing before promising an exact fit. Jacket shoulder/sleeve measurements and the dimensions of the shawls still require confirmation. No height/weight-only sizing claim is made.

Run `node --experimental-strip-types --test tests/fit.test.ts` with Node 22.6+ to check reference boundaries, the largest-measurement rule, relaxed fit, unit rounding, out-of-range results and shawl bag validation. Nine checks pass. Live desktop testing verified navigation-to-product access and sample measurements → recommendation → product size selection. Compact phone fit layout was visually inspected.

## Storefront refinement — December 2026

The navigation now uses a slim cream surface, balanced category links, category-specific embroidery studies and reduced-motion-aware stitch reveals. It hides on downward scrolling and returns on upward scrolling. Luxury has a separate `?collection=luxury` outline awaiting the owner's products.

The homepage opens on the Chinar wallpaper and cycles through a new traditional textile editorial image and a licensed pashmina detail. Slideshow text fades separately to avoid overlapping titles. Generated editorial illustrations are visual brand studies, not evidence of the shop's workshop or specific inventory.

Product dialogs use a full-height gallery column with front/side/back arrows on the photograph, separate product navigation, 100–300% zoom, drag-to-pan and reset. Front-image zoom loads lossless 1024×1536 copies derived from the original generated assets, with the established cutout masks. Side/back images retain their available 850×1275 source resolution; zoom does not create verified embroidery detail. Scrollbars are visually hidden while scrolling remains available. The runway retains the photo-angle interaction requested by the owner; no 3D scan is claimed. Scrolling over empty runway ground exits the pinned looks.

Quick add includes size selection. Bag/wishlist actions have brief visual feedback. Checkout collects delivery information and payment preference, validates the details, then prepares a WhatsApp enquiry with article IDs, sizes, quantities, customer information and public product/image links. A wa.me link cannot attach an image binary; native sharing and downloads remain separate. Payment preferences are requests for the shop to confirm, not transactions. Environment settings still control the WhatsApp number and public origin.

The small footer credit links Basit to https://basitbashir.vercel.app/ and Sharik to https://portfolio-isharik.vercel.app/. Documentary photo attribution remains available through `/image-credits.html`.

Verification: TypeScript, production build and 15 checkout/fit/cart tests. Desktop and phone product layouts and isolated checkout/artwork previews were inspected. These visual checks do not constitute an end-to-end WhatsApp send or payment test.

Latest menu treatment: the generated textile details blend into each dropdown introduction as a faint background, with a simple menu crossfade. Separate illustration badges and drawing needles have been removed. Navigation links have been moved slightly right per the final positioning request.

The size guide opens with Size chart, followed by How to measure and Find my size. Live measuring guides respond to the bust, waist and hip entries. Custom has been removed from all size selectors and bag validation; out-of-range measurements request a fit check without inventing an available size. The homepage holds the main slide for 10 seconds and the two other slides for 8 seconds each, with a progress line and no manual slideshow controls.
