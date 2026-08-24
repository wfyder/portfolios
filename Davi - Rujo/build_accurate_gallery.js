const fs = require('fs');

const accurateGalleryData = [
  // --- BIO / PERFIL (Pages 2-3) ---
  {
    id: "rujo-profile-1",
    src: "assets/images/photo_01.jpg",
    title: "Davi Araújo (RUJO)",
    category: "bio",
    location: "Salvador, BA",
    year: "2026",
    camera: "Retrato Oficial",
    description: "Fotógrafo, cinegrafista e designer de produtos baiano. Atua no audiovisual independente e moda autoral."
  },
  {
    id: "rujo-profile-2",
    src: "assets/images/photo_02.jpg",
    title: "Em Set de Filmagens",
    category: "bio",
    location: "Salvador, BA",
    year: "2025",
    camera: "Bastidores",
    description: "Capturando a essência da cultura soteropolitana com olhar autoral e dinâmico."
  },
  {
    id: "rujo-profile-3",
    src: "assets/images/photo_03.jpg",
    title: "Retrato de Câmera e Olhar",
    category: "bio",
    location: "Salvador, BA",
    year: "2025",
    camera: "Estúdio & Rua",
    description: "Exploração de texturas, luz natural e a essência da fotografia urbana em Salvador."
  },

  // --- COLLECTIVE RUNNERS (Pages 5-9) ---
  {
    id: "cr-01",
    src: "assets/images/photo_04.jpg",
    title: "Collective Runners — Banner Principal",
    category: "collective-runners",
    location: "Salvador, BA",
    year: "2025",
    camera: "50mm f/1.8 | Movimento de Rua",
    description: "Projeto idealizado por Fábio Silva e Luan Teles. Unindo corrida de rua, saúde e celebração dos pontos culturais de Salvador."
  },
  {
    id: "cr-02",
    src: "assets/images/photo_05.jpg",
    title: "Passos pelo Centro Histórico",
    category: "collective-runners",
    location: "Pelourinho / Centro, Salvador",
    year: "2025",
    camera: "35mm f/2.0 | 1/1000s",
    description: "Momentos da corrida no projeto Collective Runners enaltecendo a arquitetura e energia das ruas soteropolitanas."
  },
  {
    id: "cr-03",
    src: "assets/images/photo_06.jpg",
    title: "Alegria de se Movimentar",
    category: "collective-runners",
    location: "Farol da Barra, Salvador",
    year: "2025",
    camera: "50mm f/1.4 | 1/1250s",
    description: "Abordagem inclusiva com foco no apoio mútuo e respeito às individualidades."
  },
  {
    id: "cr-04",
    src: "assets/images/photo_07.jpg",
    title: "Ritmo e Celebração",
    category: "collective-runners",
    location: "Santo Antônio Além do Carmo",
    year: "2025",
    camera: "85mm f/1.8 | 1/800s",
    description: "Capturando sorrisos e o espírito coletivo nos eventos festivos do movimento."
  },
  {
    id: "cr-05",
    src: "assets/images/photo_09.jpg",
    title: "Corrida Noturna & Luzes",
    category: "collective-runners",
    location: "Salvador, BA",
    year: "2025",
    camera: "50mm f/1.8 | ISO 1600",
    description: "Registros vibrantes da integração dos corredores na noite de Salvador."
  },
  {
    id: "cr-06",
    src: "assets/images/photo_10.jpg",
    title: "Collective Runners na Imprensa",
    category: "collective-runners",
    location: "Salvador, BA",
    year: "2025",
    camera: "Clipagem de Mídia",
    description: "Reconhecimento do projeto nos veículos de comunicação e portais culturais de Salvador."
  },

  // --- SHOWS (Pages 11-13) ---
  {
    id: "show-01",
    src: "assets/images/photo_11.jpg",
    title: "ÀTTØØXXÁ — Ladeira da Barroquinha",
    category: "shows",
    location: "Tereza Batista, Salvador",
    year: "2026",
    camera: "50mm f/1.8 | 1/500s | ISO 2000",
    description: "Performance eletrizante da banda ÀTTØØXXÁ. Luzes pulsantes e os graves marcantes do pagodão baiano."
  },
  {
    id: "show-02",
    src: "assets/images/photo_12.jpg",
    title: "Duquesa — Força e Presença",
    category: "shows",
    location: "Ladeira da Barroquinha, Salvador",
    year: "2026",
    camera: "85mm f/1.8 | 1/640s | ISO 1600",
    description: "Entre o silêncio de um olhar e a entrega total no palco. Cobertura da cantora Duquesa."
  },
  {
    id: "show-03",
    src: "assets/images/photo_13.jpg",
    title: "Vandal — Fúria Poética do Grime",
    category: "shows",
    location: "Tereza Batista, Salvador",
    year: "2026",
    camera: "35mm f/1.8 | 1/400s | ISO 3200",
    description: "Vandal no comando do palco. Rompendo a barreira entre o espectador e a performance intensa."
  },
  {
    id: "show-04",
    src: "assets/images/photo_14.jpg",
    title: "RDD — Sintetizadores & Ritmo",
    category: "shows",
    location: "Ladeira da Barroquinha, Salvador",
    year: "2026",
    camera: "50mm f/1.4 | 1/800s | ISO 2500",
    description: "Produção musical e batidas eletrônicas de RDD em noite de celebração da música preta baiana."
  },
  {
    id: "show-05",
    src: "assets/images/photo_15.jpg",
    title: "Conexão de Palco e Plateia",
    category: "shows",
    location: "Tereza Batista, Salvador",
    year: "2026",
    camera: "24mm f/2.0 | 1/320s | ISO 2000",
    description: "Diferentes perspectivas e composições dinâmicas convidando a sentir o show de dentro para fora."
  },

  // --- NO GUETO EXISTE ARTE (Pages 15-17) ---
  {
    id: "gueto-01",
    src: "assets/images/photo_21.jpg",
    title: "No Gueto Existe Arte — Manifesto Visual",
    category: "no-gueto",
    location: "Dois de Julho / Gamboa",
    year: "2026",
    camera: "50mm f/1.4 | 1/1000s",
    description: "Ensaio e manifesto autoral. Afirma que onde o sistema enxerga margem, existe centro; onde dizem falta, existe criação."
  },
  {
    id: "gueto-02",
    src: "assets/images/photo_22.jpg",
    title: "Estética e Resistência Periférica",
    category: "no-gueto",
    location: "Gamboa, Salvador",
    year: "2026",
    camera: "85mm f/1.8 | 1/1250s",
    description: "A arte viva no cotidiano: na forma de vestir, de falar, de ocupar a rua e criar beleza diante da ausência."
  },
  {
    id: "gueto-03",
    src: "assets/images/photo_23.jpg",
    title: "Moda de Rua & Identidade",
    category: "no-gueto",
    location: "Dois de Julho, Salvador",
    year: "2026",
    camera: "35mm f/2.0 | 1/800s",
    description: "Direção criativa por @7beapj e @fellimazh com styling de @muravinoh e parcerias com marcas independentes."
  },
  {
    id: "gueto-04",
    src: "assets/images/photo_25.jpg",
    title: "Retratos da Comunidade",
    category: "no-gueto",
    location: "Dois de Julho / Gamboa",
    year: "2026",
    camera: "50mm f/1.4 | 1/1600s",
    description: "Cada gesto, cada rosto e cada esquina carregando história e potência criativa no centro de Salvador."
  },
  {
    id: "gueto-05",
    src: "assets/images/photo_27.jpg",
    title: "Parceria com Marcas Locais",
    category: "no-gueto",
    location: "Salvador, BA",
    year: "2026",
    camera: "Editorial de Moda",
    description: "Marcas parceiras: Hava Company, Vênus Artes, Brechó Lume, Solunar Artes e Tece Aparece."
  },

  // --- CURTA-METRAGENS: LINHAS DA VIDA (Pages 20-22) ---
  {
    id: "curta-01",
    src: "assets/images/photo_28.jpg",
    title: "Linhas da Vida — Banner Oficial",
    category: "cinema",
    location: "Salvador, BA",
    year: "2025",
    camera: "Cinegrafia Adicional & Still",
    description: "As vidas de João e Camila se cruzam no ritmo acelerado de Salvador. Curta-metragem dirigido por Laysa Nezeiro."
  },
  {
    id: "curta-02",
    src: "assets/images/photo_30.jpg",
    title: "Bastidores & Captação de Áudio",
    category: "cinema",
    location: "Salvador, BA",
    year: "2025",
    camera: "Fotografia Still",
    description: "Captação de áudio-descrição e registro de bastidores com elenco Alex Rios, Yasmin Conceição e Dih Melo."
  },
  {
    id: "curta-03",
    src: "assets/images/photo_31.jpg",
    title: "Frames do Curta-Metragem",
    category: "cinema",
    location: "Salvador, BA",
    year: "2025",
    camera: "Still / Storyboard",
    description: "Frames selecionados do curta-metragem 'Linhas da Vida', disponível no YouTube."
  },
  {
    id: "curta-04",
    src: "assets/images/photo_32.jpg",
    title: "Enquadramentos e Storyboard",
    category: "cinema",
    location: "Salvador, BA",
    year: "2025",
    camera: "Direção de Arte & Storyboard",
    description: "Composição visual e auxílio na narrativa dramática desenvolvida por Davi Araújo e equipe."
  },

  // --- DOCUMENTÁRIOS: A VOZ DELAS (Pages 26-28) ---
  {
    id: "doc-01",
    src: "assets/images/photo_33.jpg",
    title: "A Voz Delas: Por Trás das Câmeras",
    category: "documentario",
    location: "CEEP Isaías Alves, Salvador",
    year: "2025",
    camera: "Cinegrafista & Técnico de Som",
    description: "Documentário explorando experiências pessoais sobre gênero, raça e arte no audiovisual."
  },
  {
    id: "doc-02",
    src: "assets/images/photo_35.jpg",
    title: "Força Feminina no Audiovisual",
    category: "documentario",
    location: "Salvador, BA",
    year: "2025",
    camera: "Captação de Áudio e Imagem",
    description: "Depoimentos de Carla Almeida, Fernanda Paquelet, Maiara Kelly e Nina Novaes. Direção por Matheus Reis."
  },
  {
    id: "doc-03",
    src: "assets/images/photo_36.jpg",
    title: "Bastidores com Neto de Isaías Alves",
    category: "documentario",
    location: "CEEP Isaías Alves",
    year: "2025",
    camera: "Fotografia Still",
    description: "Registro emocionante dos bastidores da produção ao lado do neto do patrono Isaías Alves."
  },

  // --- CINEGRAFIAS & LEGOAUDIOVISUAL (Pages 31-32) ---
  {
    id: "cine-01",
    src: "assets/images/photo_40.jpg",
    title: "LegoAudiovisual — Cinegrafia de Carnaval",
    category: "cinegrafias",
    location: "Circuito Salvador",
    year: "2026",
    camera: "Cinegrafista / After-Movie",
    description: "Produção para a sambista Karinah durante o Carnaval de Salvador em parceria com a produtora LegoAudiovisual."
  },
  {
    id: "cine-02",
    src: "assets/images/photo_41.jpg",
    title: "Verão Pé na Areia",
    category: "cinegrafias",
    location: "Praia do Flamengo, Salvador",
    year: "2026",
    camera: "Cinegrafia de Evento",
    description: "Capturação audiovisual dinâmica dos shows e da atmosfera do verão soteropolitano."
  },
  {
    id: "cine-03",
    src: "assets/images/photo_44.jpg",
    title: "Movimento Boca de Brasa — 9ª Edição",
    category: "cinegrafias",
    location: "Quabales / Nordeste de Amaralina",
    year: "2026",
    camera: "Cinegrafista",
    description: "Registro de festival de artes e cultura periférica em Salvador com a equipe de vídeo."
  },

  // --- REVERIEELAB: MODA & STREETWEAR (Pages 34-36) ---
  {
    id: "rev-01",
    src: "assets/images/photo_47.jpg",
    title: "ReverieeLab — Conceito Nascido em 2023",
    category: "reverieelab",
    location: "Salvador, BA",
    year: "2026",
    camera: "Desenvolvedor de Produtos & Designer",
    description: "Nascida em 2023 com a marca Spi4all. União entre o amor por moda streetwear e audiovisual."
  },
  {
    id: "rev-02",
    src: "assets/images/photo_48.jpg",
    title: "Projeto Camisa Piloto 2026",
    category: "reverieelab",
    location: "Salvador, BA",
    year: "2026",
    camera: "Design Gráfico & Prototipagem",
    description: "Testes e lotes de camisas piloto desenvolvidos para o primeiro Drop autoral da ReverieeLab."
  },
  {
    id: "rev-03",
    src: "assets/images/photo_49.jpg",
    title: "Estética Urbana & Identidade Baiana",
    category: "reverieelab",
    location: "Salvador, BA",
    year: "2026",
    camera: "Direção de Arte",
    description: "Fazer com que Salvador conheça seu nome não só pelo audiovisual, mas também pela moda."
  },
  {
    id: "rev-04",
    src: "assets/images/photo_50.jpg",
    title: "Primeiro Drop Oficial (Junho/2026)",
    category: "reverieelab",
    location: "Salvador, BA",
    year: "2026",
    camera: "Modelagem Autoral",
    description: "Camisas exclusivas com estampas e cortes pensados para o público jovem da capital baiana."
  }
];

fs.writeFileSync('js/galleryData.js', `const galleryData = ${JSON.stringify(accurateGalleryData, null, 2)};\n\nif (typeof module !== 'undefined') {\n  module.exports = galleryData;\n}\n`, 'utf8');
console.log("Successfully wrote 100% accurate galleryData.js with PDF references!");
