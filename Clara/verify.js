const fs = require('fs');
const crypto = require('crypto');

console.log('=== VERIFYING CLARA BEAUTY PORTFOLIO ===');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('css/style.css', 'utf8');
const js = fs.readFileSync('js/main.js', 'utf8');

// 1. Check all referenced images exist
const imgMatches = [...html.matchAll(/src="([^"]+)"/g)].map(m => m[1]);
const uniqueImages = [...new Set(imgMatches)];

console.log(`Found ${uniqueImages.length} distinct image source references in HTML:`);
let allImagesExist = true;
const hashes = {};
let duplicateFound = false;

uniqueImages.forEach(img => {
  if (fs.existsSync(img)) {
    const buf = fs.readFileSync(img);
    const hash = crypto.createHash('md5').update(buf).digest('hex');
    if (hashes[hash]) {
      console.log(`DUPLICATE DETECTED: ${img} matches ${hashes[hash]}`);
      duplicateFound = true;
    } else {
      hashes[hash] = img;
      console.log(`Image: ${img} -> EXISTS & UNIQUE (OK)`);
    }
  } else {
    console.error(`MISSING IMAGE: ${img}`);
    allImagesExist = false;
  }
});

// 2. Check no emojis
const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}]/u;
const hasEmojiHtml = emojiRegex.test(html);
const hasEmojiCss = emojiRegex.test(css);
const hasEmojiJs = emojiRegex.test(js);

console.log('Emoji in HTML:', hasEmojiHtml ? 'FAIL (Emoji found)' : 'PASS (0 emojis)');
console.log('Emoji in CSS:', hasEmojiCss ? 'FAIL (Emoji found)' : 'PASS (0 emojis)');
console.log('Emoji in JS:', hasEmojiJs ? 'FAIL (Emoji found)' : 'PASS (0 emojis)');

// 3. Palette check
console.log('Palette #915d42:', css.includes('#915d42') ? 'PASS' : 'FAIL');
console.log('Palette #caa872:', css.includes('#caa872') ? 'PASS' : 'FAIL');
console.log('Palette #f8eade:', css.includes('#f8eade') ? 'PASS' : 'FAIL');

// 4. Fonts check
console.log('Font IM Fell English SC:', css.includes('IM Fell English SC') ? 'PASS' : 'FAIL');
console.log('Font Nixie One:', css.includes('Nixie One') ? 'PASS' : 'FAIL');

// 5. Gallery items count
const galleryItemMatches = [...html.matchAll(/class="gallery-item/g)];
console.log(`Gallery items count: ${galleryItemMatches.length} (Expected: 14)`);

// 6. Check gallery overlays/captions removed
const hasGalleryOverlay = html.includes('gallery-overlay') || html.includes('gallery-caption');
console.log('Gallery legends/captions removed:', !hasGalleryOverlay ? 'PASS' : 'FAIL');

// 7. Check IDs in JS match HTML
const ids = [
  'preloader', 'navToggle', 'mobileNav', 'mobileNavClose',
  'tab-social', 'tab-noivas', 'tab-cabelo',
  'calcMakeupLabel', 'calcMakeupPrice', 'calcHairLabel', 'calcHairPrice',
  'calcLocationLabel', 'calcLocationPrice', 'calcTotalDisplay', 'calcWhatsappBtn',
  'galleryGrid', 'lightboxModal', 'lightboxImage', 'lightboxClose', 'lightboxPrev', 'lightboxNext'
];

let allIdsExist = true;
ids.forEach(id => {
  if (!html.includes(`id="${id}"`)) {
    console.error(`MISSING ID in HTML: ${id}`);
    allIdsExist = false;
  }
});
console.log('All required IDs exist:', allIdsExist ? 'PASS' : 'FAIL');

console.log('========================================');
if (allImagesExist && !duplicateFound && !hasEmojiHtml && !hasEmojiCss && !hasEmojiJs && allIdsExist && !hasGalleryOverlay && galleryItemMatches.length === 14) {
  console.log('ALL VERIFICATIONS PASSED 100%!');
} else {
  console.error('SOME VERIFICATIONS FAILED!');
  process.exit(1);
}
