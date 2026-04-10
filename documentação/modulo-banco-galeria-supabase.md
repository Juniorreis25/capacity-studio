# MÓDULO — BANCO DE DADOS E GALERIA
# Capacity Studio
# Para uso no Google Antigravity — Agent Manager
# Executar após a construção da aplicação principal estar concluída

---

Você está trabalhando no projeto **Capacity Studio**, uma aplicação Next.js 14 com TypeScript
já construída. Sua tarefa agora é adicionar o módulo de persistência com Supabase e a
página de Galeria. Leia tudo antes de iniciar. Execute em sequência sem pular etapas.

---

## 1. CONTEXTO

A aplicação já gera criativos e salva os arquivos localmente em `/public/output`.
O que falta é:
1. Persistir os metadados de cada lote e criativo gerado no Supabase
2. Armazenar os arquivos PNG e HTML no Supabase Storage
3. Criar a página de Galeria que exibe o histórico completo

---

## 2. DEPENDÊNCIAS A INSTALAR

```bash
npm install @supabase/supabase-js
```

---

## 3. VARIÁVEIS DE AMBIENTE

Adicionar ao `.env` e ao `.env.example`:

```
NEXT_PUBLIC_SUPABASE_URL=sua_url_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_aqui
SUPABASE_SERVICE_ROLE_KEY=sua_chave_service_role_aqui
```

---

## 4. SCHEMA DO BANCO DE DADOS

Executar os seguintes SQLs no Supabase SQL Editor para criar as tabelas:

```sql
-- Tabela de lotes
CREATE TABLE lotes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome_evento TEXT NOT NULL,
  slug_evento TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('evento', 'informativo')),
  quantidade_criativos INTEGER NOT NULL,
  canais TEXT[] NOT NULL,
  dados_entrada JSONB NOT NULL,
  gerado_em TIMESTAMPTZ DEFAULT NOW(),
  zip_url TEXT
);

-- Tabela de criativos
CREATE TABLE criativos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lote_id UUID REFERENCES lotes(id) ON DELETE CASCADE,
  numero INTEGER NOT NULL,
  canal TEXT NOT NULL,
  angulo TEXT NOT NULL,
  headline TEXT NOT NULL,
  subtitulo TEXT,
  cta TEXT,
  legenda TEXT,
  design JSONB,
  html_url TEXT,
  png_url TEXT,
  formato JSONB NOT NULL,
  gerado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX idx_lotes_gerado_em ON lotes(gerado_em DESC);
CREATE INDEX idx_lotes_tipo ON lotes(tipo);
CREATE INDEX idx_lotes_slug ON lotes(slug_evento);
CREATE INDEX idx_criativos_lote_id ON criativos(lote_id);
CREATE INDEX idx_criativos_canal ON criativos(canal);

-- Habilitar Row Level Security (RLS)
ALTER TABLE lotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE criativos ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso (acesso público para MVP local — ajustar na fase de nuvem com auth)
CREATE POLICY "Acesso público lotes" ON lotes FOR ALL USING (true);
CREATE POLICY "Acesso público criativos" ON criativos FOR ALL USING (true);
```

---

## 5. SUPABASE STORAGE

No painel do Supabase, criar dois buckets:

```
capacity-studio-html    → arquivos HTML dos criativos
capacity-studio-png     → arquivos PNG dos criativos
capacity-studio-zip     → arquivos ZIP dos lotes
```

Todos os buckets com acesso público para o MVP.

Adicionar ao `.env.example`:

```
SUPABASE_BUCKET_HTML=capacity-studio-html
SUPABASE_BUCKET_PNG=capacity-studio-png
SUPABASE_BUCKET_ZIP=capacity-studio-zip
```

---

## 6. ESTRUTURA DE ARQUIVOS A CRIAR

```
src/
├── lib/
│   └── supabase.ts              # cliente Supabase
├── services/
│   ├── lotes-service.ts         # CRUD de lotes
│   └── criativos-service.ts     # CRUD de criativos
└── types/
    └── database.ts              # tipos das tabelas do Supabase

app/
├── galeria/
│   └── page.tsx                 # página da galeria
└── api/
    ├── galeria/
    │   └── route.ts             # GET — lista lotes com filtros
    └── galeria/
        └── [loteId]/
            └── route.ts         # GET — detalhes de um lote
```

---

## 7. CLIENTE SUPABASE (src/lib/supabase.ts)

```typescript
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/src/types/database'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Cliente para uso no frontend (anon key)
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Cliente para uso no servidor (service role — operações de escrita)
export const supabaseAdmin = createClient<Database>(supabaseUrl, supabaseServiceKey)
```

---

## 8. TIPOS DO BANCO (src/types/database.ts)

```typescript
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
```

---

## 9. SERVIÇO DE LOTES (src/services/lotes-service.ts)

```typescript
import { supabaseAdmin } from '@/src/lib/supabase'
import type { Lote } from '@/src/types/database'

export async function criarLote(dados: Omit<Lote, 'id' | 'gerado_em'>): Promise<Lote> {
  const { data, error } = await supabaseAdmin
    .from('lotes')
    .insert(dados)
    .select()
    .single()
  if (error) throw new Error(`Erro ao criar lote: ${error.message}`)
  return data
}

export async function listarLotes(filtros?: {
  tipo?: 'evento' | 'informativo'
  canal?: string
  busca?: string
  limite?: number
  offset?: number
}): Promise<{ lotes: Lote[]; total: number }> {
  let query = supabaseAdmin
    .from('lotes')
    .select('*', { count: 'exact' })
    .order('gerado_em', { ascending: false })

  if (filtros?.tipo) query = query.eq('tipo', filtros.tipo)
  if (filtros?.canal) query = query.contains('canais', [filtros.canal])
  if (filtros?.busca) query = query.ilike('nome_evento', `%${filtros.busca}%`)
  if (filtros?.limite) query = query.limit(filtros.limite)
  if (filtros?.offset) query = query.range(
    filtros.offset,
    filtros.offset + (filtros.limite || 20) - 1
  )

  const { data, error, count } = await query
  if (error) throw new Error(`Erro ao listar lotes: ${error.message}`)
  return { lotes: data || [], total: count || 0 }
}

export async function buscarLote(id: string): Promise<Lote & { criativos: Criativo[] }> {
  const { data, error } = await supabaseAdmin
    .from('lotes')
    .select('*, criativos(*)')
    .eq('id', id)
    .single()
  if (error) throw new Error(`Erro ao buscar lote: ${error.message}`)
  return data
}

export async function atualizarZipUrl(id: string, zipUrl: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('lotes')
    .update({ zip_url: zipUrl })
    .eq('id', id)
  if (error) throw new Error(`Erro ao atualizar zip_url: ${error.message}`)
}
```

---

## 10. SERVIÇO DE CRIATIVOS (src/services/criativos-service.ts)

```typescript
import { supabaseAdmin } from '@/src/lib/supabase'
import type { Criativo } from '@/src/types/database'
import fs from 'fs'

export async function salvarCriativo(
  dados: Omit<Criativo, 'id' | 'gerado_em'>,
  htmlLocalPath: string,
  pngLocalPath: string
): Promise<Criativo> {

  // Upload HTML para Supabase Storage
  const htmlBuffer = fs.readFileSync(htmlLocalPath)
  const htmlStoragePath = `${dados.lote_id}/${dados.numero}-${dados.canal}.html`
  const { data: htmlUpload, error: htmlError } = await supabaseAdmin.storage
    .from(process.env.SUPABASE_BUCKET_HTML!)
    .upload(htmlStoragePath, htmlBuffer, { contentType: 'text/html', upsert: true })
  if (htmlError) throw new Error(`Erro ao fazer upload do HTML: ${htmlError.message}`)

  // Upload PNG para Supabase Storage
  const pngBuffer = fs.readFileSync(pngLocalPath)
  const pngStoragePath = `${dados.lote_id}/${dados.numero}-${dados.canal}.png`
  const { data: pngUpload, error: pngError } = await supabaseAdmin.storage
    .from(process.env.SUPABASE_BUCKET_PNG!)
    .upload(pngStoragePath, pngBuffer, { contentType: 'image/png', upsert: true })
  if (pngError) throw new Error(`Erro ao fazer upload do PNG: ${pngError.message}`)

  // Obter URLs públicas
  const { data: htmlPublicUrl } = supabaseAdmin.storage
    .from(process.env.SUPABASE_BUCKET_HTML!)
    .getPublicUrl(htmlStoragePath)
  const { data: pngPublicUrl } = supabaseAdmin.storage
    .from(process.env.SUPABASE_BUCKET_PNG!)
    .getPublicUrl(pngStoragePath)

  // Salvar metadados no banco
  const { data, error } = await supabaseAdmin
    .from('criativos')
    .insert({
      ...dados,
      html_url: htmlPublicUrl.publicUrl,
      png_url: pngPublicUrl.publicUrl,
    })
    .select()
    .single()
  if (error) throw new Error(`Erro ao salvar criativo: ${error.message}`)
  return data
}

export async function salvarZipLote(
  loteId: string,
  zipLocalPath: string
): Promise<string> {
  const zipBuffer = fs.readFileSync(zipLocalPath)
  const zipStoragePath = `${loteId}/lote-completo.zip`
  const { error } = await supabaseAdmin.storage
    .from(process.env.SUPABASE_BUCKET_ZIP!)
    .upload(zipStoragePath, zipBuffer, {
      contentType: 'application/zip',
      upsert: true
    })
  if (error) throw new Error(`Erro ao fazer upload do ZIP: ${error.message}`)

  const { data } = supabaseAdmin.storage
    .from(process.env.SUPABASE_BUCKET_ZIP!)
    .getPublicUrl(zipStoragePath)
  return data.publicUrl
}
```

---

## 11. INTEGRAR AO ORQUESTRADOR EXISTENTE

No arquivo `src/pipeline/orchestrator.ts` já existente, adicionar as chamadas
aos serviços do Supabase ao final do pipeline:

```typescript
import { criarLote, atualizarZipUrl } from '@/src/services/lotes-service'
import { salvarCriativo, salvarZipLote } from '@/src/services/criativos-service'

// Após exportar todos os PNGs (no final da função gerarCriativos):

// 1. Criar registro do lote no Supabase
const lote = await criarLote({
  nome_evento: nomeEvento,
  slug_evento: slugEvento,
  tipo: dados.tipo,
  quantidade_criativos: criativos.length,
  canais: criativos.map(c => c.canal),
  dados_entrada: dados,
  zip_url: null,
})

// 2. Salvar cada criativo no Supabase
for (const criativo of criativos) {
  await salvarCriativo(
    {
      lote_id: lote.id,
      numero: criativo.numero,
      canal: criativo.canal,
      angulo: criativo.angulo,
      headline: criativo.copy.headline,
      subtitulo: criativo.copy.subtitulo,
      cta: criativo.copy.cta,
      legenda: criativo.copy.legenda,
      design: criativo.copy.design,
      formato: criativo.formato,
      html_url: null,
      png_url: null,
    },
    criativo.htmlPath,
    criativo.pngPath
  )
}

// 3. Salvar ZIP e atualizar URL no lote
const zipUrl = await salvarZipLote(lote.id, zipPath)
await atualizarZipUrl(lote.id, zipUrl)
```

---

## 12. API ROUTES DA GALERIA

### app/api/galeria/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { listarLotes } from '@/src/services/lotes-service'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const tipo = searchParams.get('tipo') as 'evento' | 'informativo' | null
  const canal = searchParams.get('canal') || undefined
  const busca = searchParams.get('busca') || undefined
  const limite = parseInt(searchParams.get('limite') || '20')
  const offset = parseInt(searchParams.get('offset') || '0')

  try {
    const resultado = await listarLotes({ tipo: tipo || undefined, canal, busca, limite, offset })
    return NextResponse.json(resultado)
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar galeria' }, { status: 500 })
  }
}
```

### app/api/galeria/[loteId]/route.ts

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { buscarLote } from '@/src/services/lotes-service'

export async function GET(
  request: NextRequest,
  { params }: { params: { loteId: string } }
) {
  try {
    const lote = await buscarLote(params.loteId)
    return NextResponse.json(lote)
  } catch (error) {
    return NextResponse.json({ error: 'Lote não encontrado' }, { status: 404 })
  }
}
```

---

## 13. PÁGINA DA GALERIA (app/galeria/page.tsx)

Construir página React com as seguintes seções:

### Header da galeria
- Título "Galeria de Criativos"
- Contador total de criativos gerados
- Botão "Novo lote" que redireciona para `app/page.tsx`

### Barra de filtros
- Input de busca por nome do evento (debounce de 300ms)
- Select de tipo: Todos / Evento / Informativo
- Select de canal: Todos / Instagram Feed / Instagram Story / WhatsApp / E-mail / LinkedIn
- Os filtros atualizam a listagem em tempo real via `fetch` para `/api/galeria`

### Grid de lotes
- Cards em grid responsivo (3 colunas desktop, 2 tablet, 1 mobile)
- Cada card de lote contém:
  - Nome do evento em destaque
  - Data de geração formatada (ex: "14 de agosto de 2025, 14h32")
  - Badge de tipo (Evento ou Informativo)
  - Pills dos canais cobertos
  - Linha com quantidade de criativos gerados
  - Thumbnails dos criativos em miniatura (máx 4, resto oculto com "+N")
  - Botão "Ver criativos" — expande o card ou abre modal
  - Botão "Baixar ZIP" — link direto para o zip_url do Supabase

### Modal / expansão do lote
Ao clicar em "Ver criativos", exibir grid com os criativos do lote:
- Cada criativo mostra: thumbnail PNG, canal, ângulo, headline
- Botão "Ver HTML" — abre html_url em nova aba
- Botão "Baixar PNG" — download do png_url
- Botão "Ver copy" — expande painel lateral com copy completo (headline,
  subtítulo, legenda, CTA)

### Estado vazio
Quando não houver criativos gerados ainda, exibir mensagem amigável com
botão para gerar o primeiro lote.

### Estilo
Manter identidade visual da aplicação:
- Fundo: `#0f0f23`
- Cards: `#1a1b49` com borda `#2a2b5a`
- Hover nos cards: borda `#3769fe`
- Badges de canal: fundo `#3769fe` opacidade 20%, texto `#3769fe`
- Badge Evento: fundo ciano opacidade 20%, texto `#01cdca`
- Badge Informativo: fundo branco opacidade 10%, texto branco

---

## 14. NAVEGAÇÃO

Adicionar link para a Galeria no header/nav da aplicação principal (`app/layout.tsx`):

```
[ Capacity Studio ]    [ Novo lote ]    [ Galeria ]
```

---

## 15. SEQUÊNCIA DE CONSTRUÇÃO

Execute nesta ordem:

1. Instalar `@supabase/supabase-js`
2. Criar as tabelas no Supabase conforme SQL da seção 4
3. Criar os buckets de Storage conforme seção 5
4. Adicionar variáveis de ambiente ao `.env` e `.env.example`
5. Criar `src/lib/supabase.ts`
6. Criar `src/types/database.ts`
7. Criar `src/services/lotes-service.ts`
8. Criar `src/services/criativos-service.ts`
9. Integrar ao `src/pipeline/orchestrator.ts` conforme seção 11
10. Criar `app/api/galeria/route.ts`
11. Criar `app/api/galeria/[loteId]/route.ts`
12. Criar `app/galeria/page.tsx` com todos os componentes
13. Atualizar navegação em `app/layout.tsx`
14. Testar fluxo completo: gerar lote → verificar dados no Supabase → abrir galeria

---

## 16. TESTE FINAL

Após construir, verificar:

- [ ] Lote salvo na tabela `lotes` após geração
- [ ] Criativos salvos na tabela `criativos` com URLs corretas
- [ ] Arquivos HTML acessíveis via URL pública do Supabase Storage
- [ ] Arquivos PNG acessíveis via URL pública do Supabase Storage
- [ ] ZIP acessível via URL pública do Supabase Storage
- [ ] Galeria exibe lotes gerados em ordem cronológica decrescente
- [ ] Filtros funcionando (tipo, canal, busca por nome)
- [ ] Modal de lote exibe criativos com thumbnails
- [ ] Download de PNG individual funcionando
- [ ] Download de ZIP do lote funcionando
- [ ] Navegação entre página principal e galeria funcionando
