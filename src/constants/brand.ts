export const CORES = {
  azulEscuro: '#1A1B49',  // fundos principais, blocos institucionais
  azul: '#3769FE',         // botões, destaques, CTAs
  branco: '#FFFFFF',       // textos sobre fundo escuro, espaço negativo
  ciano: '#01CDCA',        // acentos, bordas — máximo 2 elementos por peça
} as const

export const FONTES = {
  principal: 'Plus Jakarta Sans',  // contingência da Stara Sans Serif
  // Import: https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;800
  pesos: {
    headline: 800,
    subtitulo: 600,
    corpo: 500,
    apoio: 400,
  }
} as const

export const FORMATOS = {
  'instagram-feed':  { width: 1080, height: 1080 },
  'instagram-story': { width: 1080, height: 1920 },
  'whatsapp':        { width: 800,  height: 800  },
  'email':           { width: 600,  height: 0    }, // altura variável
  'linkedin':        { width: 1200, height: 628  },
} as const
