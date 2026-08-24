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

### 3.0 Tela de Loading (Estrela de 8 Pontas Linocut)
- **Superfície & Fundo**: Container fixo em tela cheia (`position: fixed; inset: 0; z-index: 99999`) com fundo neutro suave (`var(--color-sand)` / `#F7F4EE`).
- **Símbolo Central (Estrela de Xilogravura)**:
  - Vetor artesanal SVG exato de **Estrela de 8 Pontas Linocut** com ranhuras, texturas de entalhe em madeira e respingos de tinta.
  - Preenchimento e traço integrados à cor da marca (`var(--color-teal)` / `#0D3B3E`).
- **Identidade da Marca Inferior**:
  - Nome *"Juliana Rhibeiro"* em Serif editorial itálico (`var(--font-title)` + `var(--color-gold-dark)`).
  - Subtítulo *"Neurociência & Comunicação"* em fonte monospaçada/sans com kerning expandido (`letter-spacing: 0.22em`).
- **Animação Contínua de Rotação**:
  - Rotação suave em 360° no próprio eixo (`@keyframes rotateStar` a `4s linear infinite`).
- **Transição & Desempenho**:
  - Bloqueio imediato do scroll (`document.body.style.overflow = 'hidden'`).
  - Desativação suave com fade-out (`opacity: 0`, `visibility: hidden` em 0.8s) ao concluir o evento `window.onload`.

### 3.1 Header & Navegação
- **Estrutura**: Container de largura máxima `width: min(1240px, calc(100% - 80px))` centralizado com borda inferior de 1px.
- **Logomarca**: Marca circular de 36px/42px com a inicial em Serif itálico acompanhada pelo nome em duas linhas (`Juliana <em>Rhibeiro</em>`).
- **Ações & Responsividade**: Container `.header-actions` flexbox com espaçamento delimitado (`gap: 10px-14px`), agrupando o botão pill de agendamento e o manipulador de menu mobile (`.mobile-toggle`), evitando colisões e sobreposições em qualquer largura de tela.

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
- Adicione uma Tela de Loading (Preloader Editorial) com monograma rotativo, contador percentual e transição suave para uma experiência de recepção sofisticada.
- Adicione um elemento decorativo em itálico de fundo (ex: marca d'água de inicial ou assinatura com pouca opacidade).
- Inclua um selo/carimbo circular rotacionado na foto de destaque.
- Utilize um marquee deslizando frases de manifesto ou habilidades.

---

## 📱 5. Responsividade & Acessibilidade

### Breakpoints Padrão:
- **Desktop**: `> 900px` — Layout completo em colunas assimétricas.
- **Tablet**: `max-width: 900px` — As colunas do Hero e Sobre se empilham verticalmente. Galeria adaptada com `aspect-ratio: 4/5` e `object-position: center 15%`.
- **Mobile**: `max-width: 600px` — Menu mobile em gaveta, tipografia ajustada dinamicamente via `clamp()`. Galeria em 2 colunas proporcionais (`aspect-ratio: 3/4`) com foco do rosto mantido no topo/centro (`object-position: center 15%`), eliminando cortes indesejados.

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
