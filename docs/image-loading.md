Product image delivery

Every npm run build (including Vercel deployment) and npm run dev automatically runs image preparation first. Add local product images under public/images in any category or subfolder and use the shared ProductImage component for catalog cards. No separate optimization command or category-specific code change is needed.

WebP, JPEG, PNG and AVIF sources receive 480px WebP catalog variants below 99 KB. The browser and build use the same URL mapping. Originals are retained for detailed galleries, small sources are never enlarged, camera orientation is corrected, and existing transparency is preserved. New bags still require correctly prepared transparent source images; optimization cannot infer missing product detail or remove photographic backgrounds.

The build checks that every supported local image has a generated thumbnail and validates the size limits before deployment. If an image cannot fit the thumbnail budget within the quality range, the build reports the source filename instead of silently reducing its quality further. Use appropriately prepared high-resolution originals for galleries.

npm run prepare:images is also available for explicitly refreshing previews. Generated variants are included automatically in the deployment even when they have not been separately committed.

Loading priority

ProductImage shares one pair of IntersectionObservers per page or dialog. It withholds the network source until the image is within 500px of its scroll surface, starts nearby images at low priority, and promotes visible images to high priority. Explicitly eager images bypass deferral. Browsers without IntersectionObserver load normally. The homepage and opened product main photo remain immediate. No extra image compression is applied by this loading policy.
