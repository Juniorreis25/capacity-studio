export interface Lote {
  id: string
  nome_evento: string
  slug_evento: string
  tipo: 'evento' | 'informativo'
  quantidade_criativos: number
  canais: string[]
  dados_entrada: Record<string, unknown>
  gerado_em: string
  zip_url: string | null
}

export interface Criativo {
  id: string
  lote_id: string
  numero: number
  canal: string
  angulo: string
  headline: string
  subtitulo: string | null
  cta: string | null
  legenda: string | null
  design: Record<string, unknown> | null
  html_url: string | null
  png_url: string | null
  formato: { width: number; height: number }
  gerado_em: string
}

export interface Database {
  public: {
    Tables: {
      lotes: {
        Row: Lote
        Insert: Omit<Lote, 'id' | 'gerado_em'>
        Update: Partial<Omit<Lote, 'id'>>
      }
      criativos: {
        Row: Criativo
        Insert: Omit<Criativo, 'id' | 'gerado_em'>
        Update: Partial<Omit<Criativo, 'id'>>
      }
    }
  }
}
