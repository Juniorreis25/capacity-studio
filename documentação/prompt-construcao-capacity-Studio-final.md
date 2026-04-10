# PROMPT DE CONSTRUÇÃO — Capacity Studio
# Para uso no Google Antigravity — Agent Manager
# Entregar como tarefa única completa

---

Você é um agente de desenvolvimento sênior. Sua tarefa é construir do zero uma aplicação web
completa chamada **Capacity Studio** — um sistema de geração automática de criativos
para redes sociais da empresa Capacity Treinamentos.

Leia todas as instruções abaixo antes de iniciar qualquer ação. Execute tudo em sequência,
sem pular etapas. Ao final, a aplicação deve estar funcionando localmente e pronta para uso,
com estrutura preparada para deploy em nuvem na fase 2.

---

## 1. CONTEXTO DO SISTEMA

A aplicação recebe dados de um treinamento ou evento da Capacity Treinamentos e gera
criativos visuais prontos para publicação em redes sociais (Instagram, WhatsApp, e-mail,
LinkedIn). Cada criativo é composto por copy gerado via Claude API e arte visual gerada
via Gemini Imagen API (para criativos de evento) ou construída em HTML/CSS puro
(para criativos informativos).

O sistema tem dois pipelines distintos:

**Pipeline Evento:** usado para divulgação de cursos, congressos, seminários, masterclasses.
Gera imagem de fundo via Gemini Imagen API + monta HTML com elementos da marca por cima.

**Pipeline Informativo:** usado para posts de dica, alerta normativo, dado/estatística,
posicionamento institucional, convite à reflexão. Gera HTML/CSS puro, sem API de imagem.

---

## 2. STACK TÉCNICO

- **Framework:** Next.js 14 com App Router
- **Linguagem:** TypeScript (strict mode)
- **Estilização:** Tailwind CSS
- **Geração de copy:** Claude API — modelo `claude-sonnet-4-6`
- **Geração de imagem de fundo:** Gemini Imagen API (Google)
- **Exportação PNG:** Puppeteer (headless Chrome)
- **Compactação:** archiver (geração de ZIP com todos os PNGs do lote)
- **Variáveis de ambiente:** dotenv
- **Fonte dos criativos:** Plus Jakarta Sans via Google Fonts
- **Armazenamento local:** sistema de arquivos — pasta `/public/output`

### Dependências principais

```json
{
  "dependencies": {
    "next": "14.2.x",
    "react": "18.x",
    "react-dom": "18.x",
    "@anthropic-ai/sdk": "latest",
    "@google/generative-ai": "latest",
    "puppeteer": "latest",
    "archiver": "latest",
    "dotenv": "latest"
  },
  "devDependencies": {
    "typescript": "5.x",
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/archiver": "latest",
    "tailwindcss": "3.x",
    "autoprefixer": "latest",
    "postcss": "latest"
  }
}
```

---

## 3. IDENTIDADE VISUAL OBRIGATÓRIA

Todos os criativos gerados devem seguir rigorosamente:

### Paleta de cores

```typescript
export const CORES = {
  azulEscuro: '#1A1B49',  // fundos principais, blocos institucionais
  azul: '#3769FE',         // botões, destaques, CTAs
  branco: '#FFFFFF',       // textos sobre fundo escuro, espaço negativo
  ciano: '#01CDCA',        // acentos, bordas — máximo 2 elementos por peça
} as const
```

### Tipografia

```typescript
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
```

### Regras visuais críticas

- Nome oficial do evento: SEMPRE o elemento de maior destaque visual
- Ciano: nunca em texto corrido, nunca como fundo dominante
- Overlay obrigatório sobre imagens de fundo: `rgba(26, 27, 73, 0.62)`
- Hierarquia: nome → subtítulo → palestrante → info → CTA → logo
- Logo sempre presente, nunca omitir

### Formatos por canal

```typescript
export const FORMATOS = {
  'instagram-feed':  { width: 1080, height: 1080 },
  'instagram-story': { width: 1080, height: 1920 },
  'whatsapp':        { width: 800,  height: 800  },
  'email':           { width: 600,  height: 0    }, // altura variável
  'linkedin':        { width: 1200, height: 628  },
} as const
```

---

## 4. ESTRUTURA DE ARQUIVOS DO PROJETO

```
capacity-criativos/
├── .env                          # chaves de API (não versionar)
├── .env.example                  # template das variáveis de ambiente
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── README.md
│
├── app/                          # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx                  # página principal (formulário)
│   ├── globals.css
│   └── api/
│       ├── gerar/
│       │   └── route.ts          # POST — executa pipeline completo
│       ├── preview/
│       │   └── [id]/
│       │       └── route.ts      # GET — retorna HTML do criativo
│       ├── download/
│       │   └── [id]/
│       │       └── route.ts      # GET — retorna PNG do criativo
│       └── download-all/
│           └── [lote]/
│               └── route.ts      # GET — retorna ZIP com todos os PNGs
│
├── src/
│   ├── types/
│   │   └── index.ts              # tipos TypeScript do sistema
│   ├── constants/
│   │   ├── brand.ts              # cores, fontes, formatos
│   │   └── channels.ts           # canais e distribuição padrão
│   ├── pipeline/
│   │   ├── orchestrator.ts       # orquestrador principal
│   │   ├── copy-generator.ts     # geração de copy via Claude API
│   │   ├── image-generator.ts    # geração de imagem via Gemini Imagen
│   │   ├── html-renderer.ts      # montagem do HTML do criativo
│   │   └── png-exporter.ts       # exportação PNG via Puppeteer
│   ├── prompts/
│   │   ├── copy-system-prompt.ts # system prompt da Claude API
│   │   └── image-prompts.ts      # prompts JSON das 4 direções visuais
│   ├── templates/
│   │   ├── event/
│   │   │   ├── instagram-feed.ts
│   │   │   ├── instagram-story.ts
│   │   │   ├── whatsapp.ts
│   │   │   ├── email.ts
│   │   │   └── linkedin.ts
│   │   └── informativo/
│   │       ├── alerta-normativo.ts
│   │       ├── dica-pratica.ts
│   │       ├── dado-estatistica.ts
│   │       ├── posicionamento.ts
│   │       └── reflexao.ts
│   └── utils/
│       ├── validator.ts          # validação dos dados de entrada
│       ├── angle-planner.ts      # planejamento de ângulos e canais
│       └── file-manager.ts       # gerenciamento de arquivos de saída
│
├── components/
│   ├── FormularioEntrada.tsx     # formulário principal
│   ├── ProgressoGeração.tsx      # barra de progresso por etapa
│   ├── CardCriativo.tsx          # card de preview de cada criativo
│   └── ResultadoLote.tsx         # área de resultado com todos os cards
│
└── public/
    └── output/                   # criativos gerados (criado automaticamente)
        └── [slug-evento]/
            └── [timestamp]/
                ├── fundo.png
                ├── criativo-01-instagram-feed.html
                ├── criativo-01-instagram-feed.png
                └── ...
```

---

## 5. VARIÁVEIS DE AMBIENTE

Criar `.env.example`:

```
ANTHROPIC_API_KEY=sua_chave_aqui
GEMINI_API_KEY=sua_chave_aqui
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 6. TIPOS TYPESCRIPT (src/types/index.ts)

```typescript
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

export type DirecaoVisual = 'A' | 'B' | 'C' | 'D'

export type SensacaoDesejada =
  | 'transformacao-digital'
  | 'autoridade-conformidade'
  | 'velocidade-decisao'
  | 'elegancia-protocolar'

export interface BriefingVisual {
  universoTematico: string
  perfilPublico: string
  sensacaoDesejada: SensacaoDesejada
}

export interface DadosEvento {
  tipo: 'evento'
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
```

---

## 7. SYSTEM PROMPT DA CLAUDE API (src/prompts/copy-system-prompt.ts)

```typescript
export const COPY_SYSTEM_PROMPT = `
Você é o especialista em copywriting B2G da Capacity Treinamentos.

SOBRE A CAPACITY:
A Capacity Treinamento e Aperfeiçoamento é especializada em educação profissional
continuada para o setor público. Atua no mercado B2G com cursos, congressos,
seminários e masterclasses. Clientes incluem Câmara dos Deputados, Senado Federal,
TCU, Tribunais de Contas, TREs, TRTs, Defensorias Públicas e centenas de órgãos públicos.
Contatos: (61) 3049-3091 | capacity@capacitytreinamentos.com.br

TOM DE VOZ:
- Técnico e confiável — transmite segurança e autoridade
- Direto e objetivo — sem rodeios, sem linguagem vaga
- Institucional sem ser frio — próximo, mas profissional
- Orientado à ação — convida à inscrição, à decisão

GATILHOS QUE FUNCIONAM COM O GESTOR PÚBLICO:
- Prevenção de erro: "evite apontamentos, nulidades e retrabalho"
- Atualização normativa: "atualizado com a Lei 14.133 e jurisprudência de 2025"
- Risco institucional: "seu órgão está exposto a este risco"
- Aplicação imediata: "saia pronto para aplicar no dia seguinte"
- Autoridade do instrutor: "com quem vive o tema na prática"
- Urgência real: "vagas limitadas · última turma do semestre"

GATILHOS PROIBIDOS:
- "Transforme sua carreira" / "Aprenda tudo sobre X"
- "O melhor curso do mercado" / superlativos sem evidência
- Linguagem emocional genérica / tom excessivamente informal

REGRAS CRÍTICAS DE COPY:
- Headline: máximo 10 palavras, tema + promessa
- Subtítulo: máximo 15 palavras, complementa sem repetir
- CTA: máximo 5 palavras, verbo de ação
- CTAs aprovados: Inscreva-se · Garanta sua vaga · Acesse · Fale conosco · Saiba mais
- O nome do evento deve aparecer EXATAMENTE como fornecido — nunca abreviar ou substituir
- "Capacity" nunca em caixa-alta (proibido pelo manual de marca)

ESTRUTURA POR CANAL:
- Instagram: gancho (1 linha) + desenvolvimento (2-4 parágrafos curtos) + CTA + hashtags (máx 10)
- LinkedIn: abertura institucional + 3 parágrafos + CTA (mais formal, sem emojis)
- WhatsApp: máximo 300 caracteres, escaneável, máximo 1 emoji
- E-mail: assunto (máx 60 chars) + pré-header (máx 90 chars) + 4 blocos estruturados + rodapé

ÂNGULOS DISPONÍVEIS:
- prevencao: risco, erro, autuação — o que acontece sem o treinamento
- autoridade: instrutor, credenciais, experiência prática (só usar se palestrante informado)
- atualizacao: mudança normativa, jurisprudência nova
- urgencia: data próxima, vagas limitadas, última turma
- beneficio-direto: o que o participante consegue fazer diferente após o curso
- institucional: o que o órgão ganha — conformidade, risco reduzido

Responda SEMPRE e SOMENTE com JSON válido. Nenhum texto fora do JSON.
`
```

---

## 8. PROMPTS DE IMAGEM (src/prompts/image-prompts.ts)

```typescript
import type { DirecaoVisual, SensacaoDesejada } from '@/src/types'

export const MAPA_DIRECAO: Record<SensacaoDesejada, DirecaoVisual> = {
  'transformacao-digital':   'A',
  'autoridade-conformidade': 'B',
  'velocidade-decisao':      'C',
  'elegancia-protocolar':    'D',
}

export interface ImagePrompt {
  prompt: string
  negative_prompt: string
  guidance_scale: number
}

export const IMAGE_PROMPTS: Record<DirecaoVisual, ImagePrompt> = {
  A: {
    prompt: "Epic cinematic composition at the threshold between two eras, left side classical stone government architecture fading into shadow, right side dissolving into an interconnected neural network of light nodes and data streams, abstract legal document structures morphing into geometric data flows, electric cyan and deep blue light pulses suggesting artificial intelligence meeting public governance, dramatic horizon where institutional power transforms into digital intelligence, monumental scale, depth and complexity, inspiring and serious atmosphere, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, cheerful, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur",
    guidance_scale: 8.0,
  },
  B: {
    prompt: "Monumental institutional architecture blending with organic human network structures, massive stone government facades softening into interconnected flows of light representing people and pension systems, warm golden light suggesting protection and long-term security emerging from deep navy blue institutional shadows, abstract actuarial data curves and HR process flows rendered as precise geometric light streams, atmosphere balancing legal authority with human care and organizational excellence, serious yet humane, inspiring confidence and stability, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, cheerful, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur, cold, harsh, aggressive",
    guidance_scale: 8.0,
  },
  C: {
    prompt: "Abstract visualization of institutional decision velocity, dark navy blue environment with precise data streams and marketplace digital flows converging into clear decisive light beams, geometric network of procurement nodes and digital platform structures suggesting agility and transparency, sharp contrast between complexity in the background and clarity in the foreground representing defensible fast decisions, electric cyan accent pulses marking key decision points in the flow, atmosphere of controlled speed, institutional confidence and digital governance, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, cheerful, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur, chaotic, messy, overwhelming",
    guidance_scale: 8.5,
  },
  D: {
    prompt: "Majestic ceremonial hall with soaring classical columns and ornate architectural details, deep navy blue atmosphere with warm golden ceremonial light cascading from above, abstract national symbols and official protocol elements rendered as elegant geometric overlays, silk fabric textures and formal drapery suggestions in deep blue and gold, sense of order precision and institutional dignity, symmetrical monumental composition suggesting hierarchy and precedence, atmosphere of formal state ceremony and official gravitas, timeless elegance meeting institutional authority, full HD resolution, highly detailed, sharp focus, cinematic quality, photorealistic lighting, no text, no people, no logos, no faces",
    negative_prompt: "text, letters, watermark, logo, people, faces, cartoon, illustration, sketch, bright colors, red, green, yellow, orange, casual, low quality, blurry, pixelated, noise, grain, artifacts, robotic, sci-fi, fantasy, cheap, amateur, modern, digital, technological, data, network nodes",
    guidance_scale: 8.5,
  },
}
```

---

## 9. PLANEJAMENTO DE ÂNGULOS (src/utils/angle-planner.ts)

```typescript
import type { Canal, Angulo, PlanoAngulo, ConfiguracaoSaida } from '@/src/types'
import { FORMATOS } from '@/src/constants/brand'

const DISTRIBUICAO_PADRAO: Record<number, Canal[]> = {
  1: ['instagram-feed'],
  2: ['instagram-feed', 'whatsapp'],
  3: ['instagram-feed', 'whatsapp', 'email'],
  4: ['instagram-feed', 'instagram-story', 'whatsapp', 'email'],
  5: ['instagram-feed', 'instagram-story', 'whatsapp', 'email', 'linkedin'],
}

const ANGULOS_SEQUENCIA: Angulo[] = [
  'prevencao', 'atualizacao', 'urgencia',
  'beneficio-direto', 'institucional', 'autoridade'
]

export function planejarAngulos(
  config: ConfiguracaoSaida,
  temPalestrante: boolean
): PlanoAngulo[] {
  const { quantidadeCriativos, canais } = config

  // Determinar canais
  let canaisSelecionados: Canal[]
  if (canais === 'automatico') {
    const base = DISTRIBUICAO_PADRAO[Math.min(quantidadeCriativos, 5)] ||
                 DISTRIBUICAO_PADRAO[5]
    // Para N > 5, repetir ciclo
    canaisSelecionados = Array.from(
      { length: quantidadeCriativos },
      (_, i) => base[i % base.length]
    )
  } else {
    canaisSelecionados = Array.from(
      { length: quantidadeCriativos },
      (_, i) => canais[i % canais.length]
    )
  }

  // Distribuir ângulos — nunca repetir antes de esgotar os disponíveis
  // Ângulo "autoridade" só usar se houver palestrante informado
  const angulosDisponiveis = temPalestrante
    ? ANGULOS_SEQUENCIA
    : ANGULOS_SEQUENCIA.filter(a => a !== 'autoridade')

  return canaisSelecionados.map((canal, index) => ({
    criativo: index + 1,
    canal,
    angulo: angulosDisponiveis[index % angulosDisponiveis.length],
    formato: FORMATOS[canal],
  }))
}
```

---

## 10. ORQUESTRADOR (src/pipeline/orchestrator.ts)

Implementar a função principal `gerarCriativos` que executa em sequência:

```typescript
async function gerarCriativos(
  dados: DadosFormulario,
  config: ConfiguracaoSaida,
  onProgress: (etapa: string, progresso: number) => void
): Promise<ResultadoLote>
```

Etapas com callbacks de progresso:
1. `onProgress('Validando dados', 5)`
2. `onProgress('Planejando ângulos', 15)`
3. `onProgress('Gerando copy', 30)` → chamar Claude API
4. `onProgress('Gerando imagem de fundo', 55)` → chamar Gemini Imagen (só Pipeline Evento)
5. `onProgress('Renderizando criativos', 75)` → gerar HTMLs
6. `onProgress('Exportando PNGs', 90)` → Puppeteer
7. `onProgress('Concluído', 100)`

O lote deve ser identificado por `slug-do-evento/timestamp` e todos os arquivos
salvos em `/public/output/[slug]/[timestamp]/`.

---

## 11. INTERFACE (app/page.tsx e components/)

### Formulário principal

Implementar formulário em React com as seguintes seções:

**Seção A — Tipo de criativo**
Dois cards clicáveis: "Evento" e "Informativo". O card selecionado fica com borda
em `#3769FE`. Ao selecionar, exibe a seção correspondente abaixo.

**Seção B — Dados do evento** (visível quando Tipo = Evento)

Campos obrigatórios:
- Nome oficial do evento (input — campo mais importante, label em destaque)
- Tema central (input)
- Data(s) (input)
- Local e formato (input — ex: "Brasília — DF · Presencial")
- Público-alvo (textarea)
- Carga horária (input)

Campos complementares (colapsáveis em "Dados adicionais"):
- Palestrante(s) em destaque (textarea)
- Vagas (input — placeholder: "vagas limitadas")
- Link de inscrição (input)
- Certificado incluso (checkbox — marcado por padrão)

Briefing visual (seção separada com título "Direção visual da imagem"):
- Universo temático (input — ex: "Previdência pública e legislação de RPPS")
- Perfil do público (input — ex: "Gestores de fundos de pensão municipais")
- Sensação desejada (select):
  - Transformação digital e inovação
  - Autoridade e conformidade jurídica
  - Velocidade de decisão e governança
  - Elegância protocolar e cerimonial

**Seção C — Dados do criativo informativo** (visível quando Tipo = Informativo)
- Subtipo (select): Alerta normativo / Dica prática / Dado ou estatística /
  Posicionamento institucional / Convite à reflexão
- Tema ou assunto (input)
- Mensagem principal (textarea)
- Dado em destaque (input — exibido apenas para subtipo Dado/estatística)
- Fonte do dado (input — exibido apenas para subtipo Dado/estatística)

**Seção D — Configuração de saída**
- Quantidade de criativos (number input, mín 1)
- Canais: checkboxes múltiplos + opção "Distribuição automática" (desmarca os demais)
- Botão "Gerar criativos" — desabilitado até campos obrigatórios preenchidos

**Seção E — Progresso e resultado**
Exibida após clicar em Gerar. Contém:
- Barra de progresso com nome da etapa atual e percentual
- Grid de cards após conclusão, cada card com:
  - Thumbnail do criativo (preview em miniatura)
  - Nome do canal e ângulo usado
  - Botão "Ver no browser" (abre HTML em nova aba)
  - Botão "Baixar PNG"
- Botão "Baixar todos (ZIP)"

### Estilo da interface

Usar Tailwind CSS. Paleta da interface:
- Fundo da página: `#0f0f23` (quase preto azulado)
- Cards e painéis: `#1a1b49` (azul escuro da marca)
- Bordas: `#3769fe` para elementos ativos, `#2a2b5a` para inativos
- Texto principal: `#ffffff`
- Texto secundário: `#8b8fbc`
- Botão primário: `bg-[#3769FE]` hover `bg-[#2855e0]`
- Acento: `#01cdca` para progresso e destaques

---

## 12. TEMPLATES HTML DOS CRIATIVOS (src/templates/)

Cada template é uma função TypeScript que recebe os dados do copy e o caminho
da imagem de fundo (para eventos) e retorna uma string HTML completa e self-contained.

Estrutura obrigatória de todo template de evento:

```typescript
export function gerarTemplate(copy: CopyGerado, fundoPath: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;800&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: ${formato.width}px; height: ${formato.height}px; overflow: hidden; }
    .criativo {
      width: 100%; height: 100%;
      position: relative;
      background-image: url('${fundoPath}');
      background-size: cover;
      background-position: center;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .overlay {
      position: absolute; inset: 0;
      background: rgba(26, 27, 73, 0.62);
    }
    .conteudo {
      position: relative; z-index: 2;
      width: 100%; height: 100%;
      display: flex; flex-direction: column;
      padding: [adequado ao canal];
    }
  </style>
</head>
<body>
  <div class="criativo">
    <div class="overlay"></div>
    <div class="conteudo">
      [logo SVG inline]
      [nome do evento — maior destaque]
      [subtítulo]
      [palestrante se disponível]
      [informações de apoio]
      [CTA]
    </div>
  </div>
</body>
</html>`
}
```

Logo da Capacity: reconstruir via SVG inline com símbolo CP (arco C + arco P +
círculo central) na cor correta para o fundo. Para fundos escuros usar `#FFFFFF`.

---

## 13. EXPORTAÇÃO PNG (src/pipeline/png-exporter.ts)

```typescript
import puppeteer from 'puppeteer'

export async function exportarPNG(
  htmlPath: string,
  pngPath: string,
  formato: { width: number; height: number }
): Promise<void> {
  const browser = await puppeteer.launch({ headless: true })
  const page = await browser.newPage()
  await page.setViewport({ width: formato.width, height: formato.height })
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' })
  await page.waitForTimeout(1000) // aguardar carregamento de fontes
  await page.screenshot({ path: pngPath, type: 'png', fullPage: false })
  await browser.close()
}
```

Após exportar todos os PNGs do lote, gerar ZIP com `archiver` contendo todos
os arquivos PNG organizados por canal.

---

## 14. PREPARAÇÃO PARA NUVEM

Estruturar desde o início para facilitar migração:

- Todas as configurações via variáveis de ambiente (zero hardcode)
- `src/utils/file-manager.ts` com interface abstrata de storage:
  ```typescript
  interface StorageAdapter {
    salvar(caminho: string, conteudo: Buffer | string): Promise<string>
    ler(caminho: string): Promise<Buffer>
    listar(prefixo: string): Promise<string[]>
  }
  ```
  Implementar `LocalStorageAdapter` para o MVP.
  Na fase 2, implementar `S3StorageAdapter` ou `GCSStorageAdapter` sem alterar o restante.

- Documentar no `README.md`:
  - Instruções de instalação local
  - Variáveis de ambiente necessárias
  - Seção "Deploy em nuvem" com passos para Vercel + Google Cloud Storage

---

## 15. SEQUÊNCIA DE CONSTRUÇÃO

Execute nesta ordem exata:

1. Inicializar projeto Next.js 14 com TypeScript e Tailwind
2. Instalar todas as dependências
3. Criar `.env.example` e `.gitignore`
4. Implementar `src/types/index.ts` e `src/constants/`
5. Implementar `src/prompts/copy-system-prompt.ts` e `src/prompts/image-prompts.ts`
6. Implementar `src/utils/validator.ts`, `src/utils/angle-planner.ts` e `src/utils/file-manager.ts`
7. Implementar `src/pipeline/copy-generator.ts`
8. Implementar `src/pipeline/image-generator.ts`
9. Criar todos os templates em `src/templates/`
10. Implementar `src/pipeline/html-renderer.ts`
11. Implementar `src/pipeline/png-exporter.ts`
12. Implementar `src/pipeline/orchestrator.ts`
13. Implementar todas as API Routes em `app/api/`
14. Construir componentes React em `components/`
15. Construir `app/page.tsx` com o formulário completo
16. Testar pipeline completo com os dados de exemplo abaixo
17. Gerar `README.md` completo

---

## 16. TESTE FINAL

Após construir, executar teste completo com:

```json
{
  "tipo": "evento",
  "nomeEvento": "Contratações Summit Espírito Santo 2026",
  "temaCentral": "A nova era das licitações públicas — Governança, Dados e Inteligência Artificial",
  "datas": "27, 28 e 29 de abril de 2026",
  "localFormato": "Vitória — ES · Presencial",
  "publicoAlvo": "Servidores e gestores que atuam com licitações, contratos, controle interno, auditoria, governança pública e Lei 14.133/2021",
  "cargaHoraria": "3 dias de imersão",
  "palestrantes": "Ministro Bruno Dantas (TCU) — Palestra Magna · Benjamim Zymler (TCU) · André Baeta (TCU)",
  "briefingVisual": {
    "universoTematico": "Contratações públicas, governança, inteligência artificial e controle",
    "perfilPublico": "Gestores, auditores e servidores de órgãos públicos federais e estaduais",
    "sensacaoDesejada": "transformacao-digital"
  },
  "quantidadeCriativos": 3,
  "canais": "automatico"
}
```

Resultado esperado: 3 criativos gerados (Instagram Feed, WhatsApp, E-mail),
copy em português com identidade Capacity, imagem de fundo Direção A gerada
pelo Gemini Imagen, PNGs exportados, ZIP disponível para download.

---

## 17. ENTREGÁVEIS ESPERADOS

Confirmar que estão funcionando antes de encerrar:

- [ ] `npm run dev` inicia sem erros em `http://localhost:3000`
- [ ] Formulário completo com validação funcionando
- [ ] Pipeline Evento: copy + imagem Gemini + HTML + PNG gerados
- [ ] Pipeline Informativo: copy + HTML + PNG gerados
- [ ] Preview de cada criativo abre no browser
- [ ] Download individual PNG funcionando
- [ ] Download ZIP com todos os PNGs funcionando
- [ ] Pasta `/public/output` organizada por evento/timestamp
- [ ] `README.md` com instruções completas
- [ ] `.env.example` documentado
- [ ] Interface responsiva e com identidade visual da Capacity
