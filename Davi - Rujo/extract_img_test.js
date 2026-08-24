const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

async function extractImages() {
    try {
        const outputDir = path.join(__dirname, 'assets', 'img');
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        const dataBuffer = fs.readFileSync('PORTFÓLIO - Davi Araújo_20260628_131128_0000.pdf');
        const uint8Data = new Uint8Array(dataBuffer);
        const parser = new PDFParse(uint8Data);
        await parser.load();

        console.log("PDF loaded successfully!");
        // Let's test if parser has image methods or resolveEmbeddedImage
        let imgCount = 0;
        for (let pageNum = 1; pageNum <= 36; pageNum++) {
            try {
                // Check if getImage exists
                const img = await parser.getImage(pageNum);
                if (img) {
                    console.log(`Page ${pageNum} image retrieved`);
                }
            } catch (e) {
                // ignore per-page error
            }
        }
    } catch (err) {
        console.error("Error:", err.message);
    }
}

extractImages();
