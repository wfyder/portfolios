const fs = require('fs');
const { PDFParse } = require('pdf-parse');

async function dumpAllText() {
    try {
        const dataBuffer = fs.readFileSync('PORTFÓLIO - Davi Araújo_20260628_131128_0000.pdf');
        const uint8Data = new Uint8Array(dataBuffer);
        const parser = new PDFParse(uint8Data);
        await parser.load();
        
        const res = await parser.getText();
        fs.writeFileSync('pdf_full_text.txt', typeof res === 'string' ? res : res.text, 'utf8');
        console.log("Dumped text to pdf_full_text.txt");
    } catch (err) {
        console.error("Error:", err);
    }
}

dumpAllText();
