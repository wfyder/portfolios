const fs = require('fs');
const path = require('path');

// Read JPEG header to get width and height
function getJpegSize(filePath) {
    const buf = fs.readFileSync(filePath);
    let i = 2; // Skip SOI marker
    while (i < buf.length) {
        if (buf[i] !== 0xFF) break;
        const marker = buf[i + 1];
        // SOF0 (0xC0), SOF1 (0xC1), SOF2 (0xC2)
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

function mapPhotos() {
    const imgDir = path.join(__dirname, 'assets', 'images');
    const files = fs.readdirSync(imgDir).filter(f => f.endsWith('.jpg'));
    console.log(`Found ${files.length} images.`);

    const report = files.map(f => {
        const fp = path.join(imgDir, f);
        const stat = fs.statSync(fp);
        const size = getJpegSize(fp);
        const aspect = size.width && size.height ? (size.width / size.height).toFixed(2) : 'N/A';
        const orientation = size.width > size.height ? 'landscape' : (size.width < size.height ? 'portrait' : 'square');
        return { file: f, sizeKB: Math.round(stat.size / 1024), width: size.width, height: size.height, orientation, aspect };
    });

    console.table(report);
}

mapPhotos();
