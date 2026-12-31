# Cloudflare Pages backup

Deploy the same GitHub repository, isharik/Nunu-Website (owner isharik), alongside Vercel. Vercel remains the primary host.

## Git deployment settings

- Repository is isharik/Nunu-Website.
- Production branch is main.
- Root directory is the repository root.
- Framework is React (Vite).
- Build command is npm run build.
- Output directory is dist.
- Set NODE_VERSION to 24 in the Cloudflare build environment.
- Leave VITE_PUBLIC_SITE_URL unset so order product and image links use the current public host. If a custom origin is required, set it to the Cloudflare production URL.
- The existing public WhatsApp number is the default. Set VITE_WHATSAPP_NUMBER only to override it.
- Copy contact variables only when configured on the primary host. VITE_ variables are public build values.

Git integration should be enabled so future main pushes update both hosts. Create a Pages project through Import an existing Git repository. Do not create a Direct Upload project if dashboard Git integration is desired.

## Compatibility

The site is a static Vite build with local media and client-side WhatsApp checkout. It requires no Cloudflare Functions or paid services.

public/_headers supplies the image and hashed-bundle cache policies used by the primary deployment. public/_redirects preserves the legacy bag photo URLs. Existing Vercel configuration stays in place.

The December build has approximately 790 files. Check the final build again before upload. Pages Free allows 20,000 files, 25 MiB per file and 500 builds per month.

## Verification after deployment

Open the production pages.dev URL on desktop and phone. Check main collections, Luxury, product deep links, images and HD zoom, video playback, bag, delivery choices and the final bill. Confirm WhatsApp product and photo links use the Cloudflare origin. Check a legacy bag photo URL redirects to its cutout image.

## Availability

This provides a separate backup URL. It does not automatically redirect visitors from a failed vercel.app address. Automated failover would need a separately configured custom domain and traffic routing.

Bags and saved pieces use browser storage per origin. They will be separate on the Vercel and Cloudflare URLs.

Official reference links

- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/get-started/git-integration/
