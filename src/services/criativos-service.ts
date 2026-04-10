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
  const { error: htmlError } = await supabaseAdmin.storage
    .from(process.env.SUPABASE_BUCKET_HTML!)
    .upload(htmlStoragePath, htmlBuffer, { contentType: 'text/html', upsert: true })
  if (htmlError) throw new Error(`Erro ao fazer upload do HTML: ${htmlError.message}`)

  // Upload PNG para Supabase Storage
  const pngBuffer = fs.readFileSync(pngLocalPath)
  const pngStoragePath = `${dados.lote_id}/${dados.numero}-${dados.canal}.png`
  const { error: pngError } = await supabaseAdmin.storage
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
