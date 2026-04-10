export type TipoCriativo = 'evento' | 'informativo'

export type SubtipoInformativo =
  | 'alerta-normativo'
  | 'dica-pratica'
  | 'dado-estatistica'
  | 'posicionamento'
  | 'reflexao'

export type Canal =
  | 'instagram-feed'
  | 'instagram-story'
  | 'whatsapp'
  | 'email'
  | 'linkedin'

export type Angulo = 'prevencao' | 'autoridade' | 'atualizacao' |
                     'urgencia' | 'beneficio-direto' | 'institucional'

export type DirecaoVisual = 'A' | 'B' | 'C' | 'D' | 'A_FOTO' | 'B_FOTO' | 'C_FOTO' | 'D_FOTO'

export type SensacaoDesejada =
  | 'transformacao-digital'
  | 'autoridade-conformidade'
  | 'velocidade-decisao'
  | 'elegancia-protocolar'

export type EstiloImagem = 'abstrato' | 'fotorrealista'

export interface BriefingVisual {
  universoTematico: string
  perfilPublico: string
  sensacaoDesejada: SensacaoDesejada
  estiloImagem: EstiloImagem
}

export interface IdentidadeVisual {
  paletaCores: string[]
  corPrimaria: string
  corSecundaria: string
  estiloVisual: 'moderno' | 'classico' | 'tecnologico' | 'elegante' | 'institucional'
  sensacaoDesejada: SensacaoDesejada
  logoEvento: {
    presente: boolean
    descricao: string
    urlImagem: string | null
  }
  elementosGraficos: string[]
  sugestaoPromptImagem: string
}

export interface DadosEvento {
  tipo: 'evento'
  urlEvento?: string
  nomeEvento: string          // campo mais importante — nunca abreviar
  temaCentral: string
  datas: string
  localFormato: string
  publicoAlvo: string
  cargaHoraria: string
  palestrantes?: string
  vagas?: string
  linkInscricao?: string
  certificadoIncluso?: boolean
  briefingVisual: BriefingVisual
  identidadeVisual?: IdentidadeVisual
}

export interface DadosInformativo {
  tipo: 'informativo'
  subtipo: SubtipoInformativo
  tema: string
  mensagemPrincipal: string
  dadoDestaque?: string       // obrigatório para subtipo dado-estatistica
  fonteDado?: string
}

export type DadosFormulario = DadosEvento | DadosInformativo

export interface ConfiguracaoSaida {
  quantidadeCriativos: number
  canais: Canal[] | 'automatico'
}

export interface PlanoAngulo {
  criativo: number
  canal: Canal
  angulo: Angulo
  formato: { width: number; height: number }
}

export interface CopyGerado {
  criativo: number
  canal: Canal
  angulo: Angulo
  headline: string
  subtitulo: string
  informacoesApoio: string
  cta: string
  legenda: string
  design: {
    fundo: string
    texto: string
    destaque: string
    cianoUso: string
    logo: string
    logoCor: string
  }
}

export interface CriativoGerado {
  id: string
  lote: string
  criativo: number
  canal: Canal
  angulo: Angulo
  htmlPath: string
  pngPath: string
  copy: CopyGerado
}

export interface ResultadoLote {
  lote: string
  evento: string
  criativos: CriativoGerado[]
  zipPath: string
  geradoEm: string
}
