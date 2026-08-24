const sharp = require('sharp');
const fs = require('fs');

async function generateCleanLogoAssets() {
  const inputPath = 'assets/images/logo-original.png';
  const image = sharp(inputPath);
  const { width, height } = await image.metadata();
  const { data } = await image.raw().toBuffer({ resolveWithObject: true });

  // 1. Identify true logo pixels (exclude JPEG/PNG compression artifact box)
  // True logo pixels are dark letters (r,g,b < 80, a > 100) or star details (gold/white/textured inside star)
  const trueLogoMask = new Uint8Array(width * height);
  
  let minX = width, minY = height, maxX = 0, maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      // Alpha threshold: ignore compression noise below alpha 90
      if (a < 90) continue;

      const brightness = (r + g + b) / 3;

      // Ignore light gray/white background noise if any
      if (brightness > 220) continue;

      // This is a legitimate logo pixel!
      trueLogoMask[y * width + x] = 1;

      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  const pad = 8;
  const cropX = Math.max(0, minX - pad);
  const cropY = Math.max(0, minY - pad);
  const cropW = Math.min(width - cropX, maxX - minX + pad * 2);
  const cropH = Math.min(height - cropY, maxY - minY + pad * 2);

  console.log(`Tight crop: x=${cropX}, y=${cropY}, w=${cropW}, h=${cropH}`);

  const blackBuf = Buffer.alloc(width * height * 4);
  const whiteBuf = Buffer.alloc(width * height * 4);
  const goldBuf = Buffer.alloc(width * height * 4);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const idx = i * 4;

      if (!trueLogoMask[i]) {
        // Completely transparent
        blackBuf[idx + 3] = 0;
        whiteBuf[idx + 3] = 0;
        goldBuf[idx + 3] = 0;
        continue;
      }

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      const brightness = (r + g + b) / 3;
      const isBlackLetter = (brightness < 65);

      // BLACK LOGO
      blackBuf[idx] = r;
      blackBuf[idx + 1] = g;
      blackBuf[idx + 2] = b;
      blackBuf[idx + 3] = a;

      // WHITE LOGO (For Dark Theme)
      if (isBlackLetter) {
        whiteBuf[idx] = 255;
        whiteBuf[idx + 1] = 255;
        whiteBuf[idx + 2] = 255;
        whiteBuf[idx + 3] = a;
      } else {
        // Star inner highlight / gold details
        whiteBuf[idx] = 255;
        whiteBuf[idx + 1] = 220;
        whiteBuf[idx + 2] = 110;
        whiteBuf[idx + 3] = a;
      }

      // GOLD LOGO
      if (isBlackLetter) {
        goldBuf[idx] = 230;
        goldBuf[idx + 1] = 198;
        goldBuf[idx + 2] = 135;
        goldBuf[idx + 3] = a;
      } else {
        goldBuf[idx] = 255;
        goldBuf[idx + 1] = 240;
        goldBuf[idx + 2] = 180;
        goldBuf[idx + 3] = a;
      }
    }
  }

  // Save clean cropped PNGs
  await sharp(blackBuf, { raw: { width, height, channels: 4 } })
    .extract({ left: cropX, top: cropY, width: cropW, height: cropH })
    .png()
    .toFile('assets/images/logo-black.png');

  await sharp(whiteBuf, { raw: { width, height, channels: 4 } })
    .extract({ left: cropX, top: cropY, width: cropW, height: cropH })
    .png()
    .toFile('assets/images/logo-white.png');

  await sharp(goldBuf, { raw: { width, height, channels: 4 } })
    .extract({ left: cropX, top: cropY, width: cropW, height: cropH })
    .png()
    .toFile('assets/images/logo-gold.png');

  // Favicon (J letter + star)
  const iconX = Math.round(cropX + cropW * 0.50);
  const iconW = Math.round(cropW * 0.32);
  await sharp(whiteBuf, { raw: { width, height, channels: 4 } })
    .extract({ left: iconX, top: cropY, width: iconW, height: cropH })
    .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile('assets/images/favicon.png');

  console.log('Clean logo assets regenerated successfully!');
}

generateCleanLogoAssets().catch(console.error);
