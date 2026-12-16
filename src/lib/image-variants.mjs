// Shared by the browser and build pipeline, including future product folders.
export function productThumbnail(src) {
 if (typeof src !== 'string' || src.startsWith('/images/luxury/zoom/') || !/^\/images\/(?!thumbs\/)[^?#]+\.(?:webp|png|jpe?g|avif)$/i.test(src)) return null;
 const target = src.replace('/images/', '/images/thumbs/');
 return /\.webp$/i.test(target) ? target : target + '.webp';
}
