const fs = require('fs');
const pdfjsLib = require('pdfjs-dist');

async function dumpPdfPageByPage() {
  const data = new Uint8Array(fs.readFileSync('PORTFÓLIO - Davi Araújo_20260628_131128_0000.pdf'));
  const pdf = await pdfjsLib.getDocument({ data }).promise;

  console.log(`=== TOTAL PAGES: ${pdf.numPages} ===\n`);

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const text = textContent.items.map(s => s.str.trim()).filter(Boolean).join(' ');
    
    const ops = await page.getOperatorList();
    const imgOps = [];
    for (let i = 0; i < ops.fnArray.length; i++) {
      if (
        ops.fnArray[i] === pdfjsLib.OPS.paintImageXObject ||
        ops.fnArray[i] === pdfjsLib.OPS.paintInlineImageXObject ||
        ops.fnArray[i] === pdfjsLib.OPS.paintImageXObjectRepeat
      ) {
        imgOps.push(ops.argsArray[i][0]);
      }
    }

    console.log(`--- PAGE ${pageNum} ---`);
    console.log(`Images (${imgOps.length}): ${imgOps.join(', ')}`);
    console.log(`Text: ${text}`);
    console.log('');
  }
}

dumpPdfPageByPage().catch(console.error);
