document.addEventListener('DOMContentLoaded', () => {
  const btnCopy = document.getElementById('btn-copy-code');

  const snippet = `<!-- TELA DE LOADING - ESTRELA XILOGRAVURA (EXATA DA FOTO) -->
<div class="brand-loading-screen">
  <svg class="star-loader" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
    <g class="star-linocut" fill="#0D1111">
      <!-- Corpo Principal da Estrela -->
      <path d="M 498,62 L 578,318 L 824,172 L 682,418 L 948,498 L 684,582 L 832,834 L 580,676 L 502,938 L 432,674 L 166,836 L 316,580 L 50,504 L 318,416 L 182,170 L 428,320 Z" />

      <!-- Linhas Parelas de Xilogravura nas Bordas -->
      <g fill="none" stroke="#0D1111" stroke-linecap="round">
        <path d="M 474,136 L 434,318" stroke-width="6" />
        <path d="M 524,138 L 572,306" stroke-width="5" />
        <path d="M 466,220 L 452,280" stroke-width="3" />
        <path d="M 618,290 L 802,184" stroke-width="5" />
        <path d="M 700,402 L 814,212" stroke-width="6" />
        <path d="M 650,260 L 760,198" stroke-width="3" />
        <path d="M 708,446 L 924,480" stroke-width="6" />
        <path d="M 706,558 L 926,516" stroke-width="6" />
        <path d="M 740,436 L 900,466" stroke-width="3" />
        <path d="M 700,600 L 816,804" stroke-width="6" />
        <path d="M 598,690 L 800,816" stroke-width="5" />
        <path d="M 630,720 L 760,800" stroke-width="3" />
        <path d="M 522,900 L 568,696" stroke-width="6" />
        <path d="M 476,900 L 442,696" stroke-width="5" />
        <path d="M 488,820 L 468,730" stroke-width="3" />
        <path d="M 300,598 L 188,810" stroke-width="6" />
        <path d="M 412,690 L 194,818" stroke-width="5" />
        <path d="M 360,720 L 230,800" stroke-width="3" />
        <path d="M 292,558 L 74,520" stroke-width="6" />
        <path d="M 294,446 L 76,486" stroke-width="6" />
        <path d="M 260,564 L 100,534" stroke-width="3" />
        <path d="M 300,400 L 196,192" stroke-width="6" />
        <path d="M 402,308 L 202,188" stroke-width="5" />
        <path d="M 350,280 L 240,200" stroke-width="3" />
      </g>
      <circle cx="420" cy="700" r="3" />
      <circle cx="585" cy="305" r="2.5" />
      <circle cx="160" cy="845" r="2" />
      <circle cx="835" cy="165" r="2.5" />
      <circle cx="955" cy="505" r="3" />
      <circle cx="490" cy="948" r="2" />
    </g>
  </svg>
</div>

<style>
.brand-loading-screen {
  position: fixed;
  inset: 0;
  background-color: #F5F0E4;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.star-loader {
  width: 200px;
  height: 200px;
  animation: rotateStar 4s linear infinite;
  transform-origin: center center;
}

@keyframes rotateStar {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>`;

  btnCopy.addEventListener('click', () => {
    navigator.clipboard.writeText(snippet).then(() => {
      const btnText = btnCopy.querySelector('span');
      const originalText = btnText.textContent;
      btnText.textContent = '¡SVG Exato Copiado!';
      btnCopy.style.backgroundColor = '#16A34A';

      setTimeout(() => {
        btnText.textContent = originalText;
        btnCopy.style.backgroundColor = '#0A0D0D';
      }, 2500);
    });
  });
});
