# 🎨 Guia Estético & Sistema de Design — Editorial Organic Portfolio

Este documento especifica a estrutura visual, o sistema de tipografia, a hierarquia de componentes e as diretrizes de layout utilizadas neste projeto. Ele foi formulado para servir como referência estrutural e de composição visual para outros portfólios, independente da paleta de cores utilizada.

---

## 🌟 1. Conceito Visual & Filosofia

O estilo deste portfólio é baseado na abordagem **Editorial Craft** (Design Editorial e Estrutural).

### Pilares da Estética:
1. **Contraste Tipográfico Editorial**: Combinação entre uma fonte Serif refinada com itálicos expressivos (*Fraunces*) e fontes Sans e Mono limpas e estruturadas (*DM Sans* e *DM Mono*).
2. **Assimetria & Ritmo Visual**: Grids desalinhadas propositalmente (ex: `0.94fr` vs `1.06fr`), carimbos flutuantes, marcas d'água de assinatura e numeradores de seção no estilo editorial de revista.
3. **Detalhes Artesanais**: Selos circulares rotacionados, divisores sutis de `1px`, micro-animações de hover suaves e banners contínuos (marquees) de manifesto.
4. **Hierarquia por Superfícies & Molduras**: Alternância de blocos visuais claros, neutros e escuros para delimitar seções e conduzir a leitura do usuário.

---

## 🔤 2. Sistema de Tipografia

### Fontes Importadas (Google Fonts)
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap">
```

### Tokens de Tipografia CSS:
```css
:root {
  --serif: 'Fraunces', Georgia, serif;
  --sans: 'DM Sans', sans-serif;
  --mono: 'DM Mono', monospace;
}
```

### Hierarquia & Regras de Uso:

1. **Titulares H1 e H2 (Serif Itálico + Sans)**
   - **Tamanho H1**: Dynamic Responsive `clamp(67px, 8vw, 112px)` com `line-height: 0.85`.
   - **Tamanho H2**: Dynamic Responsive `clamp(48px, 6vw, 76px)` com `line-height: 0.89`.
   - **Composição**: Texto base em Sans bold (`--sans`) + Palavras-chave destacadas envolvidas em `<span>` ou `<em>` usando Serif Itálico (`--serif`).

2. **Subtítulos de Cards / Serviços (H3)**
   - Fonte: `var(--serif)`, `font-size: 25px`, `font-weight: 500`, `letter-spacing: -0.04em`.

3. **Textos de Corpo (Body Text)**
   - Fonte: `var(--sans)`, `font-size: 14px`, `line-height: 1.65`.

4. **Kickers / Eyebrows / Numeradores (Labels Monospaçados)**
   - Fonte: `var(--mono)`, `font-size: 10px`, `letter-spacing: 0.1em`, `text-transform: uppercase`.
   - Utilizado em prefixos de seção (ex: `01 <span></span> SOBRE`), badges e tags de categoria.

---

## 🧩 3. Componentes e Padrões de Layout

### 3.1 Header & Navegação
- **Estrutura**: Container de largura máxima `width: min(1240px, calc(100% - 80px))` centralizado com borda inferior de 1px.
- **Logomarca**: Marca circular de 34px com a inicial em Serif itálico acompanhada pelo nome em duas linhas (`Nome <em>Sobrenome</em>`).
- **Links do Menu**: Pequenos (11px), monospaçados/sans suaves com transição suave no hover.

### 3.2 Hero Section com Carimbo Flutuante (Stamp)
- **Grid Assecional**: 2 colunas assimétricas (`0.94fr 1.06fr`).
- **Visual do Hero**: Foto com moldura em container recortado e filtro suave de saturação (`filter: saturate(0.9)`).
- **Elemento Diferencial (Stamp Circular)**:
  - Círculo de `130px x 130px` posicionado com `transform: rotate(-15deg)` sobrepondo a imagem.
  - Texto circular ao redor ("conceito · presença · identidade") e texto central em itálico ("feito à mão").

### 3.3 Marquee Contínuo (Letreiro Deslizante)
- Faixa preenchida de destaque com texto monospaçado e ícones decorativos.
- Animação CSS contínua em loop:
```css
.marquee-track {
  display: flex;
  width: max-content;
  align-items: center;
  gap: 42px;
  animation: drift 24s linear infinite;
  font-family: var(--mono);
  font-size: 10px;
  text-transform: uppercase;
}

@keyframes drift {
  from { transform: translateX(0); }
  to { transform: translateX(-25%); }
}
```

### 3.4 Lista de Serviços Interativa
- Layout em lista/tabela de 3 colunas (`80px 1fr 40px`) com bordas inferiores finas.
- **Efeito Hover**: Translação da linha para a direita em 10px (`padding-left: 10px`) com transição suave de cor.

### 3.5 Galeria Assimétrica de Trabalhos
- Grid de 2 colunas com alturas e alinhamento pela base (`align-items: end`):
  - Card 1 (Alto): `height: 470px`
  - Card 2 (Largo): `height: 370px`
- **Efeito Hover na Imagem**: Leve zoom suave no container com `overflow: hidden` (`transform: scale(1.03)` em `400ms ease`).

### 3.6 Bloco Destaque / Seção em Fundo Inverso
- Card dividido em 2 áreas contrastantes:
  - Esquerda: Bloco de destaque com texto claro e botão principal.
  - Direita: Bloco com lista de passos numerados (01, 02, 03) separados por bordas translúcidas.

### 3.7 Grid de Contato / Ações Rápidas
- Cards com borda fina (`1px solid`) que flutuam sutilmente no hover (`transform: translateY(-3px)`) e alteram o tom da borda.

### 3.8 Tela de Loading (Brand Loader — Estrela de 8 Pontas em Xilogravura / Linocut)
- **Conceito & Estética Visual**:
  - Loader de tela cheia com a marca registrada do projeto: uma **Estrela de 8 Pontas inspirada em entalhes de Xilogravura / Linocut (Woodblock)**.
  - Possui acabamento artesanal contendo ranhuras de entalhe paralelas (*printing chatter*), bordas orgânicas e pequenos pontos de imperfeição de tinta (*speckles*), reforçando a estética *Editorial Craft*.
- **Integração com a Paleta de Cores do Portfólio**:
  - **Paleta Dinâmica**: A cor da tela de carregamento **é derivada diretamente da paleta de cores definida para o portfólio**, garantindo consistência cromática independente do tema adotado (claro, escuro, terroso, minimalista, etc.).
  - **Fundo do Loader**: Utiliza a variável da cor de fundo principal da marca/projeto (ex: `var(--bg-primary)`, `var(--bg)` ou o tom vintage padrão `#F5F0E4`).
  - **Grafismo SVG**: A estrela, ranhuras e texturas utilizam a cor primária de texto ou contraste da marca (ex: `var(--text-primary)`, `var(--brand)` ou `currentColor` / tom escuro `#0D1111`).
- **Comportamento & Animação**:
  - Animação de rotação contínua de 360° no sentido horário (`4s linear infinite`), centralizada na origem do container.
- **Especificação Técnica CSS & Adaptabilidade de Tema**:
```css
/* Container Fixado de Tela Cheia com Cores Dinâmicas */
.brand-loading-screen {
  position: fixed;
  inset: 0;
  background-color: var(--bg-primary, #F5F0E4); /* Herda a cor de fundo do tema do portfólio */
  color: var(--text-primary, #0D1111);         /* Herda a cor principal/marca do portfólio */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

/* Estrela SVG & Rotação Contínua */
.star-loader {
  width: 200px;
  height: 200px;
  animation: rotateStar 4s linear infinite;
  transform-origin: center center;
}

/* O SVG utiliza 'currentColor' para herdar a cor do tema do portfólio */
.star-loader .star-linocut {
  fill: currentColor;
}

.star-loader .star-chatter {
  stroke: currentColor;
}

@keyframes rotateStar {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```
- **Composição do Vetor SVG (`viewBox="0 0 1000 1000"`)**:
  - `<path>` com o polígono base da estrela entalhada (`fill="currentColor"`).
  - Grupo `<g fill="none" stroke="currentColor">` contendo ranhuras paralelas de textura com `stroke-width` entre `3px` e `6px`.
  - Elementos `<circle>` posicionados nas extremidades simulando respingos de tinta do bloco de madeira (`fill="currentColor"`).

---

## 🛠️ 4. Guia Passo a Passo para Aplicar em Outros Portfólios

Se você deseja aplicar essa mesma estrutura visual a outro portfólio (ex: Designer, Desenvolvedor, Arquiteto, Fotógrafo, Médico), siga este roteiro:

### Passo 1: Configurar a Importação de Fontes
Adicione a importação do Google Fonts (*Fraunces*, *DM Sans*, *DM Mono*) no topo do seu CSS ou `<head>`.

### Passo 2: Definir o Reset e Estilo Global
```css
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
}
```

### Passo 3: Construir a Estrutura do Container
Crie uma classe utilitária de container para manter o alinhamento de todas as seções:
```css
.section-shell {
  width: min(1240px, calc(100% - 80px));
  margin-inline: auto;
}
```

### Passo 4: Estruturar as Seções Principais
- **Hero**: Use um título H1 com tamanho grande (`clamp`) onde o substantivo principal fica em itálico Serif (`<span>palavra</span>`).
- **Seções com Número**: Em cada seção, coloque um kicker no topo:
  ```html
  <div class="section-kicker">01 <span></span> SOBRE MIM</div>
  ```
- **Lista de Projetos/Serviços**: Use a estrutura de lista delimitada por bordas sutis.

### Passo 5: Adicionar os Micro-detalhes de Encantamento
- Adicione um elemento decorativo em itálico de fundo (ex: marca d'água de inicial ou assinatura com pouca opacidade).
- Inclua um selo/carimbo circular rotacionado na foto de destaque.
- Utilize um marquee deslizando frases de manifesto ou habilidades.

### Passo 6: Implementar a Tela de Carregamento (Brand Loader)
- Insira o container fixo de carregamento (`.brand-loading-screen`) com o SVG da Estrela de Xilogravura rotacionando a 360°.
- **Vincular à Paleta do Tema**: Garanta que as propriedades `background-color` e `color` do loader utilizem as variáveis de cor do portfólio (`var(--bg-primary)` e `var(--text-primary)` ou `currentColor`), fazendo com que a tela de carregamento se adapte automaticamente a qualquer paleta de cores escolhida.
- No JavaScript (`DOMContentLoaded` ou `window.onload`), remova ou oculte o loader com uma transição suave de opacidade (`fade-out`).

---

## 📱 5. Responsividade & Acessibilidade

### Breakpoints Padrão:
- **Desktop**: `> 900px` — Layout completo em colunas assimétricas.
- **Tablet**: `max-width: 900px` — As colunas do Hero e Sobre se empilham verticalmente.
- **Mobile**: `max-width: 600px` — O menu do cabeçalho é simplificado ou ocultado, tipografia ajustada dinamicamente via `clamp()`, padding reduzido para `calc(100% - 42px)`.

### Acessibilidade (Reduced Motion):
```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```
