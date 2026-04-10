import puppeteer from 'puppeteer'
import fs from 'fs'
import { promises as fsPromises } from 'fs'
import path from 'path'
import archiver from 'archiver'

export async function exportarPNG(
  htmlPath: string,
  pngPath: string,
  formato: { width: number; height: number }
): Promise<void> {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  })
  try {
    const page = await browser.newPage()
    // Email tem altura variável (height: 0 no brand.ts)
    const viewportWidth = formato.width
    const viewportHeight = formato.height > 0 ? formato.height : 1200
    
    await page.setViewport({ width: viewportWidth, height: viewportHeight })
    
    // Converter path para file URL
    const fileUrl = `file://${path.resolve(htmlPath).replace(/\\/g, '/')}`
    
    await page.goto(fileUrl, { waitUntil: 'networkidle0' })
    
    // Aguardar carregar fontes se necessário
    await new Promise(r => setTimeout(r, 1000))
    
    await page.screenshot({ 
      path: pngPath, 
      type: 'png', 
      fullPage: formato.height === 0 
    })
  } finally {
    await browser.close()
  }
}

export async function gerarZIP(lotePath: string, zipDestino: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(zipDestino)
    const archive = archiver('zip', { zlib: { level: 9 } })

    output.on('close', () => resolve())
    archive.on('error', (err) => reject(err))

    archive.pipe(output)
    archive.directory(lotePath, false)
    archive.finalize()
  })
}
