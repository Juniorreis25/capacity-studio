import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import puppeteer from 'puppeteer'
import fs from 'fs'
import path from 'path'
import os from 'os'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

export async function POST(req: NextRequest) {
  let screenshotPath = ''
  
  try {
    const { url } = await req.json()

    if (!url) {
      return NextResponse.json({ error: 'URL é obrigatória' }, { status: 400 })
    }

    // 1. Fetch HTML (Textual)
    const textualResponse = await fetch(url)
    const htmlSnippet = await textualResponse.text()
    const sanitizedHtml = htmlSnippet
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
        .substring(0, 50000)

    // 2. Captura Visual com Puppeteer
    const browser = await puppeteer.launch({ headless: true })
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 800 })
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 })
    
    screenshotPath = path.join(os.tmpdir(), `screenshot-${Date.now()}.png`)
    await page.screenshot({ path: screenshotPath })
    await browser.close()

    const imageBase64 = fs.readFileSync(screenshotPath).toString('base64')

    // 3. Chamada Claude (Multimodal)
    const claudeResponse = await anthropic.messages.create({
      model: 'claude-sonnet-4-6', 
      max_tokens: 4000,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Analise as informações abaixo (HTML e Screenshot) de uma landing page de evento e extraia os dados estruturados em JSON.
              
              HTML: 
              ${sanitizedHtml}
              
              REGRAS DE EXTRAÇÃO TEXTUAL:
              - nomeEvento, temaCentral, datas, localFormato, publicoAlvo, cargaHoraria, palestrantes, linkInscricao.
              
              REGRAS DE ANÁLISE VISUAL:
              - paletaCores: array com até 4 cores predominantes em HEX (excluindo branco e preto puros)
              - corPrimaria: a cor mais dominante em HEX
              - corSecundaria: a segunda cor mais presente em HEX
              - estiloVisual: uma palavra entre: moderno / classico / tecnologico / elegante / institucional
              - sensacaoDesejada: uma entre: transformacao-digital / autoridade-conformidade / velocidade-decisao / elegancia-protocolar
              - logoEvento: objeto com { presente: boolean, descricao: string, urlImagem: string | null }
              - elementosGraficos: array de strings descrevendo elementos visuais presentes
              - sugestaoPromptImagem: string com sugestão em inglês para o prompt de imagem da Gemini Imagen baseado no estilo identificado. A sugestaoPromptImagem deve conter apenas descrições de: ambiente físico, iluminação, atmosfera, paleta de cores e estilo fotográfico. NUNCA incluir referências a elementos de interface, cards, ícones, textos, botões ou layouts de página. O objetivo é descrever apenas o cenário visual de fundo, não replicar a interface da página.
              
              Responda APENAS com JSON válido.`
            },
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: 'image/png',
                data: imageBase64,
              },
            },
          ],
        }
      ],
      temperature: 0,
    })

    const text = claudeResponse.content[0].type === 'text' ? claudeResponse.content[0].text : ''
    const match = text.match(/\{[\s\S]*\}/)
    
    if (!match) {
        throw new Error('Não foi possível processar os dados visuais e textuais da página.')
    }

    const data = JSON.parse(match[0])

    return NextResponse.json(data)

  } catch (error: any) {
    console.error('Erro na extração de URL:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  } finally {
    // 4. Limpeza do arquivo temporário
    if (screenshotPath && fs.existsSync(screenshotPath)) {
      try {
        fs.unlinkSync(screenshotPath)
      } catch (e) {
        console.warn('Erro ao deletar screenshot temporário:', e)
      }
    }
  }
}
