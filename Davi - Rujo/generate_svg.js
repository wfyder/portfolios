const fs = require('fs');
const path = require('path');

function createSvgFiles() {
  const whitePng = fs.readFileSync('assets/images/logo-white.png');
  const blackPng = fs.readFileSync('assets/images/logo-black.png');
  const goldPng = fs.readFileSync('assets/images/logo-gold.png');

  const whiteBase64 = whitePng.toString('base64');
  const blackBase64 = blackPng.toString('base64');
  const goldBase64 = goldPng.toString('base64');

  // W=381, H=235 aspect ratio (approx 1.621)
  const svgWhite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 381 235" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <image href="data:image/png;base64,${whiteBase64}" width="381" height="235" />
</svg>`;

  const svgBlack = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 381 235" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <image href="data:image/png;base64,${blackBase64}" width="381" height="235" />
</svg>`;

  const svgGold = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 381 235" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <image href="data:image/png;base64,${goldBase64}" width="381" height="235" />
</svg>`;

  fs.writeFileSync('assets/images/logo-white.svg', svgWhite);
  fs.writeFileSync('assets/images/logo-black.svg', svgBlack);
  fs.writeFileSync('assets/images/logo-gold.svg', svgGold);
  fs.writeFileSync('assets/images/logo.svg', svgWhite); // Default logo is white for dark theme

  console.log('Created logo-white.svg, logo-black.svg, logo-gold.svg, and logo.svg successfully!');
}

createSvgFiles();
