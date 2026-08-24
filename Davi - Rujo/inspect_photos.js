const fs = require('fs');
const path = require('path');

function getJpegDimensions(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xFF) break;
    const marker = buf[i + 1];
    if (marker === 0xC0 || marker === 0xC1 || marker === 0xC2) {
      const height = buf.readUInt16BE(i + 5);
      const width = buf.readUInt16BE(i + 7);
      return { width, height };
    }
    const len = buf.readUInt16BE(i + 2);
    i += 2 + len;
  }
  return { width: 0, height: 0 };
}

const dir = path.join(__dirname, 'assets', 'images');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).sort();

files.forEach(file => {
  const fp = path.join(dir, file);
  const buf = fs.readFileSync(fp);
  const dim = getJpegDimensions(buf);
  const sizeKb = (buf.length / 1024).toFixed(1);
  console.log(`${file}: ${sizeKb} KB, ${dim.width}x${dim.height}`);
});
