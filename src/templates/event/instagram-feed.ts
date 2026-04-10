import { CopyGerado } from '@/src/types'
import { CORES, FORMATOS } from '@/src/constants/brand'

export function templateInstagramFeed(copy: CopyGerado, fundoPath: string, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
  const formato = FORMATOS['instagram-feed']
  const d = dados.tipo === 'evento' ? dados : null
  
  return `<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;800&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      width: ${formato.width}px; 
      height: ${formato.height}px; 
      overflow: hidden;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .criativo {
      width: 100%; height: 100%;
      position: relative;
      background-image: url('${fundoPath}');
      background-size: cover;
      background-position: center;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      color: white;
    }
    .overlay {
      position: absolute; inset: 0;
      background: rgba(26, 27, 73, 0.65);
      z-index: 1;
    }
    .conteudo {
      position: relative; z-index: 2;
      padding: 80px;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .main-text {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 16px;
      margin-top: -20px;
    }
    .nome-evento {
      font-weight: 800;
      font-size: 56px;
      line-height: 1;
      color: #FFFFFF;
      max-width: 95%;
      margin-bottom: 8px;
    }
    .headline {
      font-weight: 600;
      font-size: 26px;
      line-height: 1.2;
      color: rgba(255, 255, 255, 0.9);
      max-width: 90%;
    }
    .subtitulo {
      font-weight: 500;
      font-size: 16px;
      color: ${CORES.ciano};
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .infos {
      margin-top: 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border-left: 2px solid ${CORES.azul};
      padding-left: 16px;
    }
    .info-line {
      font-weight: 400;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.75);
    }
    .footer {
      display: flex;
      justify-content: flex-start;
    }
    .cta {
      background: ${CORES.azul};
      color: white;
      padding: 16px 32px;
      font-weight: 800;
      font-size: 20px;
      text-transform: uppercase;
      border-radius: 4px;
      display: inline-block;
    }
  </style>
</head>
<body>
  <div class="criativo">
    <div class="overlay"></div>
    <div style="position: absolute; top: 24px; left: 0; padding: 8px 16px 8px 0; background: rgba(26, 27, 73, 0.45); border-radius: 0 8px 8px 0; z-index: 10; display: flex; align-items: center;">
      <img src="${logoUrl}" alt="Capacity Treinamentos" style="height: 56px; width: auto; margin-left: 24px;">
    </div>
      
    <div class="conteudo">
      <div class="main-text">
        <h1 class="nome-evento">${nomeEvento}</h1>
        <h2 class="headline">${copy.headline}</h2>
        <h3 class="subtitulo">${copy.subtitulo}</h3>
        
        <div class="infos">
          <div class="info-line">📅 ${d?.datas} · 📍 ${d?.localFormato}</div>
          <div class="info-line">🎤 ${d?.palestrantes || 'Corpo Docente Capacity'} · ✅ ${d?.certificadoIncluso ? 'Certificado Incluso' : ''}</div>
        </div>
      </div>
      
      <div class="footer">
        <div class="cta">${copy.cta}</div>
      </div>
    </div>
  </div>
</body>
</html>`
}
