import { 
  DadosFormulario, 
  ConfiguracaoSaida, 
  ResultadoLote, 
  CriativoGerado,
  PlanoAngulo,
  CopyGerado
} from '../types'
import { validarDados } from '../utils/validator'
import { planejarAngulos } from '../utils/angle-planner'
import { gerarCopy } from './copy-generator'
import { gerarImagemFundo } from './image-generator'
import { renderizarHTML } from './html-renderer'
import { exportarPNG, gerarZIP } from './png-exporter'
import { fileManager } from '../utils/file-manager'
import { criarLote, atualizarZipUrl } from '@/src/services/lotes-service'
import { salvarCriativo, salvarZipLote } from '@/src/services/criativos-service'
import path from 'path'
import fs from 'fs'
const fsPromises = fs.promises

export async function gerarCriativos(
  dados: DadosFormulario,
  config: ConfiguracaoSaida,
  onProgress: (etapa: string, progresso: number) => void
): Promise<ResultadoLote> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  const slug = dados.tipo === 'evento' 
    ? dados.nomeEvento.toLowerCase().replace(/[^a-z0-9]/g, '-')
    : dados.tema.toLowerCase().replace(/[^a-z0-9]/g, '-')
  
  const loteId = `${slug}/${timestamp}`
  const loteDir = path.join(process.cwd(), 'public', 'output', loteId)
  await fsPromises.mkdir(loteDir, { recursive: true })

  // 1. Validando dados
  onProgress('Validando dados', 5)
  const validation = validarDados(dados)
  if (!validation.valid) {
    throw new Error(`Dados inválidos: ${validation.errors.join(', ')}`)
  }

  // 2. Planejando ângulos
  onProgress('Planejando ângulos', 15)
  const temPalestrante = dados.tipo === 'evento' && !!dados.palestrantes
  const plano = planejarAngulos(config, temPalestrante)

  // 3. Gerando copy
  onProgress('Gerando copy', 30)
  const copies = await gerarCopy(dados, plano)

  // 4. Gerando imagem de fundo (só para Evento)
  let fundoPath: string | undefined = undefined
  if (dados.tipo === 'evento') {
    onProgress('Gerando imagem de fundo', 55)
    try {
      const promptSugestao = dados.identidadeVisual?.sugestaoPromptImagem
      const estiloManual = dados.briefingVisual.estiloImagem
      const elementosGraficos = dados.identidadeVisual?.elementosGraficos
      
      const imgBuffer = await gerarImagemFundo(
        dados.briefingVisual.sensacaoDesejada, 
        slug, 
        promptSugestao,
        estiloManual,
        elementosGraficos
      )
      const relativeFundoPath = path.join(loteId, 'fundo.png')
      fundoPath = await fileManager.salvar(relativeFundoPath, imgBuffer)
    } catch (error) {
       console.warn('Falha ao gerar imagem de fundo, usando cor sólida no template', error)
       // Continuar sem fundo ou com fallback
    }
  }

  // 5. Renderizando e Exportando
  const criativos: CriativoGerado[] = []
  
  for (let i = 0; i < plano.length; i++) {
    const p = plano[i]
    const copy = copies.find(c => c.criativo === p.criativo) || copies[0]
    
    onProgress(`Processando criativo ${i + 1}/${plano.length}`, 60 + (i / plano.length) * 30)

    // HTML
    const html = renderizarHTML(copy, dados, fundoPath)
    const htmlFileName = `criativo-${p.criativo}-${p.canal}.html`
    const relativeHtmlPath = path.join(loteId, htmlFileName)
    const fullHtmlPath = await fileManager.salvar(relativeHtmlPath, html)

    // PNG
    const pngFileName = `criativo-${p.criativo}-${p.canal}.png`
    const relativePngPath = path.join(loteId, pngFileName)
    const fullPngPath = path.join(loteDir, pngFileName)
    
    await exportarPNG(fullHtmlPath, fullPngPath, p.formato)

    criativos.push({
      id: `${p.criativo}-${p.canal}`,
      lote: loteId,
      criativo: p.criativo,
      canal: p.canal,
      angulo: p.angulo,
      htmlPath: relativeHtmlPath,
      pngPath: relativePngPath,
      copy
    })
  }

  // 6. Gerando ZIP
  onProgress('Gerando pacote ZIP', 95)
  // 6. Gerando ZIP (Fora da pasta do lote para evitar recursão infinita)
  onProgress('Gerando pacote ZIP', 95)
  const zipFileName = `lote-${timestamp}.zip`
  const fullZipPath = path.join(process.cwd(), 'public', 'output', zipFileName)
  const relativeZipPath = zipFileName
  await gerarZIP(loteDir, fullZipPath)

  onProgress('Concluído localmente, sincronizando com nuvem...', 98)
  
  try {
    // 7. Persistência no Supabase (Opcional - só se chaves estiverem presentes)
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      // 7.1 Criar registro do lote
      const loteDb = await criarLote({
        nome_evento: dados.tipo === 'evento' ? dados.nomeEvento : dados.tema,
        slug_evento: slug,
        tipo: dados.tipo,
        quantidade_criativos: criativos.length,
        canais: criativos.map(c => c.canal),
        dados_entrada: dados as any,
        zip_url: null,
      })

      // 7.2 Salvar cada criativo
      for (const c of criativos) {
        // Obter caminhos absolutos para upload
        const fullHtml = path.join(process.cwd(), 'public', 'output', c.htmlPath)
        const fullPng = path.join(process.cwd(), 'public', 'output', c.pngPath)

        await salvarCriativo(
          {
            lote_id: loteDb.id,
            numero: c.criativo,
            canal: c.canal,
            angulo: c.angulo,
            headline: c.copy.headline,
            subtitulo: c.copy.subtitulo,
            cta: c.copy.cta,
            legenda: c.copy.legenda,
            design: c.copy.design as any,
            formato: c.formato,
            html_url: null,
            png_url: null,
          },
          fullHtml,
          fullPng
        )
      }

      // 7.3 Salvar ZIP e atualizar
      const zipUrl = await salvarZipLote(loteDb.id, fullZipPath)
      await atualizarZipUrl(loteDb.id, zipUrl)
    }
  } catch (supabaseError) {
    console.error('Erro na sincronização Supabase:', supabaseError)
    // Não travamos o retorno local por erro na nuvem
  }

  onProgress('Concluído', 100)

  return {
    lote: loteId,
    evento: dados.tipo === 'evento' ? dados.nomeEvento : dados.tema,
    criativos,
    zipPath: relativeZipPath,
    geradoEm: new Date().toISOString()
  }
}
