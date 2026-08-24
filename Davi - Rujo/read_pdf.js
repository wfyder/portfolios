const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

async function extractContent() {
    try {
        const dataBuffer = fs.readFileSync('PORTFÓLIO - Davi Araújo_20260628_131128_0000.pdf');
        const uint8Data = new Uint8Array(dataBuffer);
        const parser = new PDFParse(uint8Data);
        await parser.load();
        
        const info = await parser.getInfo();
        console.log("=== INFO ===");
        console.log(JSON.stringify(info, null, 2));

        const textResult = await parser.getText();
        console.log("=== TEXT RESULT ===");
        console.log(textResult);

        // Check if there are pages or text per page
        if (info && info.numPages) {
            console.log(`Total Pages: ${info.numPages}`);
            for (let i = 1; i <= info.numPages; i++) {
                try {
                    const pageText = await parser.getPageText(i);
                    console.log(`--- PAGE ${i} ---`);
                    console.log(pageText);
                } catch (e) {
                    console.log(`Error getting page ${i} text:`, e.message);
                }
            }
        }
    } catch (err) {
        console.error("Error processing PDF:", err);
    }
}

extractContent();
