Product image delivery

Catalog cards use 480px WebP thumbnails via srcset. Product galleries retain full-resolution source files. Bag images are precomputed transparent cutouts, so visitors do not perform canvas background removal. All bag and cotton source images remain below 200 KB.

After adding or replacing product WebPs, run npm run prepare:images and commit the generated public/images/thumbs files. The production build verifies thumbnail references and size limits. New bags should be prepared as transparent cutouts before adding them to the catalog.
