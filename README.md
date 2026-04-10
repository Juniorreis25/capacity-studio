# Capacity Studio — Geração de Criativos

O **Capacity Studio** é uma ferramenta interna da Capacity Treinamentos diseñada para automatizar a geração de criativos para redes sociais (Instagram, WhatsApp, E-mail, LinkedIn) utilizando Inteligência Artificial.

## 🚀 Funcionalidades

- **Pipeline de Eventos:** Gera copies persuasivos via Claude 3.5 Sonnet e imagens de fundo conceituais via Gemini Imagen (simulado no MVP).
- **Pipeline Informativo:** Cria artes baseadas em dados, alertas normativos e dicas práticas utilizando templates HTML/CSS puros.
- **Exportação Multi-formato:** Gera versões otimizadas para Feed, Story, WhatsApp e E-mail.
- **Automação de Design:** Exporta automaticamente para PNG e organiza em pacotes ZIP.

## 🛠️ Stack Técnica

- **Framework:** Next.js 14 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **IA (Copy):** Anthropic Claude API (@anthropic-ai/sdk)
- **Renderização:** Puppeteer (Headless Chrome)
- **Compactação:** Archiver

## 📋 Pré-requisitos

1. Node.js 18+ instalado.
2. Chave de API da Anthropic (Claude).
3. Chave de API da Google Gemini (opcional para o MVP, pois utiliza fallback).

## ⚙️ Instalação e Execução

1. Clone o repositório ou navegue até a pasta.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure as variáveis de ambiente:
   - Crie um arquivo `.env` na raiz.
   - Copie o conteúdo de `.env.example` e insira suas chaves.
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse `http://localhost:3000`.

## 📁 Estrutura do Projeto

- `app/`: Rotas e layouts do Next.js.
- `src/pipeline/`: Lógica principal de geração e orquestração.
- `src/templates/`: Arquivos TS que geram o HTML de cada criativo.
- `src/prompts/`: Instruções e guias para as IAs.
- `public/output/`: Diretório onde os arquivos gerados são salvos.

## ☁️ Deploy em Nuvem

Para realizar o deploy em produção (ex: Vercel):
1. Configure as variáveis de ambiente na plataforma de deploy.
2. **Importante:** Como o Puppeteer exige um ambiente de execução robusto, recomenda-se utilizar uma rota API externa ou um serviço como `browserless.io` em produção.
3. Altere o `LocalStorageAdapter` para um `S3StorageAdapter` (AWS S3 ou Google Cloud Storage) em `src/utils/file-manager.ts`.

---
Produzido para Capacity Treinamentos.
