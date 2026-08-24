const fs = require('fs');
const path = require('path');

function extractJpegs() {
    const pdfPath = 'PORTFÓLIO - Davi Araújo_20260628_131128_0000.pdf';
    const outDir = path.join(__dirname, 'assets', 'images');
    if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
    }

    const buf = fs.readFileSync(pdfPath);
    console.log(`PDF size: ${buf.length} bytes`);

    let count = 0;
    let i = 0;

    while (i < buf.length - 3) {
        // Look for JPEG SOI marker 0xFF 0xD8 0xFF
        if (buf[i] === 0xFF && buf[i+1] === 0xD8 && buf[i+2] === 0xFF) {
            let start = i;
            let j = start + 3;
            let foundEoi = false;

            // Search for JPEG EOI marker 0xFF 0xD9
            while (j < buf.length - 1) {
                if (buf[j] === 0xFF && buf[j+1] === 0xD9) {
                    foundEoi = true;
                    let end = j + 2;
                    let imgData = buf.subarray(start, end);
                    // Filter out tiny thumbnails (e.g. < 5KB)
                    if (imgData.length > 5000) {
                        count++;
                        const imgName = `photo_${count.toString().padStart(2, '0')}.jpg`;
                        fs.writeFileSync(path.join(outDir, imgName), imgData);
                        console.log(`Extracted ${imgName} (${(imgData.length / 1024).toFixed(1)} KB)`);
                    }
                    i = end;
                    break;
                }
                j++;
            }
            if (!foundEoi) {
                i++;
            }
        } else {
            i++;
        }
    }

    console.log(`Finished! Total images extracted: ${count}`);
}

extractJpegs();
