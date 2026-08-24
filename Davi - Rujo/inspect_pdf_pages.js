const fs = require('fs');
const pdfjsLib = require('pdfjs-dist');

async function inspectPages() {
  const data = new Uint8Array(fs.readFileSync('PORTFÓLIO - Davi Araújo_20260628_131128_0000.pdf'));
  const loadingTask = pdfjsLib.getDocument({ data });
  const pdf = await loadingTask.promise;
  
  console.log(`PDF has ${pdf.numPages} pages`);

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const text = textContent.items.map(s => s.str).join(' ');
    
    const operatorList = await page.getOperatorList();
    const imageNames = [];
    for (let j = 0; j < operatorList.fnArray.length; j++) {
      if (
        operatorList.fnArray[j] === pdfjsLib.OPS.paintImageXObject ||
        operatorList.fnArray[j] === pdfjsLib.OPS.paintInlineImageXObject ||
        operatorList.fnArray[j] === pdfjsLib.OPS.paintImageXObjectRepeat
      ) {
        imageNames.push(operatorList.argsArray[j][0]);
      }
    }

    console.log(`Page ${i}: ${imageNames.length} image(s). Text: "${text.substring(0, 120)}..."`);
  }
}

inspectPages().catch(err => console.error(err));
