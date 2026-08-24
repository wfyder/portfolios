const fs = require('fs');
const pdfjsLib = require('pdfjs-dist');

async function mapPdfImages() {
  const data = new Uint8Array(fs.readFileSync('PORTFÓLIO - Davi Araújo_20260628_131128_0000.pdf'));
  const loadingTask = pdfjsLib.getDocument({ data });
  const pdf = await loadingTask.promise;
  
  console.log(`PDF Total Pages: ${pdf.numPages}`);

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const text = textContent.items.map(s => s.str).join(' ').replace(/\s+/g, ' ').trim();
    
    const operatorList = await page.getOperatorList();
    let imgCount = 0;
    for (let j = 0; j < operatorList.fnArray.length; j++) {
      if (
        operatorList.fnArray[j] === pdfjsLib.OPS.paintImageXObject ||
        operatorList.fnArray[j] === pdfjsLib.OPS.paintInlineImageXObject ||
        operatorList.fnArray[j] === pdfjsLib.OPS.paintImageXObjectRepeat
      ) {
        imgCount++;
      }
    }

    console.log(`Page ${i.toString().padStart(2, '0')}: ${imgCount} imgs | Text snippet: "${text.substring(0, 100)}..."`);
  }
}

mapPdfImages().catch(console.error);
