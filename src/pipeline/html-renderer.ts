import { CopyGerado, DadosFormulario } from '../types'
import { templateInstagramFeed } from '../templates/event/instagram-feed'
import { templateWhatsapp } from '../templates/event/whatsapp'
import { templateEmail } from '../templates/event/email'
import { templateInstagramStory } from '../templates/event/instagram-story'
import { templateLinkedin } from '../templates/event/linkedin'

import { templateAlertaNormativo } from '../templates/informativo/alerta-normativo'
import { 
  templateDicaPratica, 
  templateDadoEstatistica, 
  templatePosicionamento, 
  templateReflexao 
} from '../templates/informativo/variacoes'

import path from 'path'

export function renderizarHTML(
  copy: CopyGerado,
  dados: DadosFormulario,
  fundoPath?: string,
  logoUrl?: string
): string {
  const absoluteFundoPath = fundoPath ? `file://${fundoPath.replace(/\\/g, '/')}` : ''
  
  // Logos Absolutos para Puppeteer
  const assetsPath = path.join(process.cwd(), 'public', 'assets')
  const logoBranco = `file://${path.join(assetsPath, 'logo-capacity-branco.png').replace(/\\/g, '/')}`
  const logoTransparente = `file://${path.join(assetsPath, 'logo-capacity-transparente.png').replace(/\\/g, '/')}`

  const nomeExibicao = dados.tipo === 'evento' ? dados.nomeEvento : dados.tema

  if (dados.tipo === 'evento') {
    // Pipeline de Evento — Geralmente escuro
    const finalLogoUrl = logoUrl || logoBranco 

    switch (copy.canal) {
      case 'instagram-feed':
        return templateInstagramFeed(copy, absoluteFundoPath, finalLogoUrl, nomeExibicao, dados)
      case 'whatsapp':
        return templateWhatsapp(copy, absoluteFundoPath, finalLogoUrl, nomeExibicao, dados)
      case 'email':
        return templateEmail(copy, absoluteFundoPath, finalLogoUrl, nomeExibicao, dados)
      case 'instagram-story':
        return templateInstagramStory(copy, absoluteFundoPath, finalLogoUrl, nomeExibicao, dados)
      case 'linkedin':
        return templateLinkedin(copy, absoluteFundoPath, finalLogoUrl, nomeExibicao, dados)
      default:
        return templateInstagramFeed(copy, absoluteFundoPath, finalLogoUrl, nomeExibicao, dados)
    }
  } else {
    // Pipeline Informativo — Fundo Azul Escuro oficial
    const finalLogoUrl = logoUrl || logoBranco

    switch (dados.subtipo) {
      case 'alerta-normativo':
        return templateAlertaNormativo(copy, finalLogoUrl, nomeExibicao, dados)
      case 'dica-pratica':
        return templateDicaPratica(copy, finalLogoUrl, nomeExibicao, dados)
      case 'dado-estatistica':
        return templateDadoEstatistica(copy, finalLogoUrl, nomeExibicao, dados)
      case 'posicionamento':
        return templatePosicionamento(copy, finalLogoUrl, nomeExibicao, dados)
      case 'reflexao':
        return templateReflexao(copy, finalLogoUrl, nomeExibicao, dados)
      default:
        return templateAlertaNormativo(copy, finalLogoUrl, nomeExibicao, dados)
    }
  }
}
