import { CopyGerado, DadosFormulario } from '@/src/types'
import { CORES, FORMATOS } from '@/src/constants/brand'

export function templateAlertaNormativo(copy: CopyGerado, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
  const formato = FORMATOS['instagram-feed']
  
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
      background: ${CORES.azulEscuro};
      display: flex;
      flex-direction: column;
      color: white;
      padding: 80px;
    }
    .header {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 20px;
    }
    .tag {
      background: ${CORES.ciano};
      color: ${CORES.azulEscuro};
      padding: 10px 20px;
      font-weight: 800;
      font-size: 18px;
      text-transform: uppercase;
      border-radius: 4px;
    }
    .content {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 16px;
    }
    .nome-evento {
      font-weight: 800;
      font-size: 52px;
      line-height: 1.1;
      border-left: 12px solid ${CORES.azul};
      padding-left: 40px;
      color: #FFFFFF;
    }
    .headline {
      font-weight: 600;
      font-size: 24px;
      line-height: 1.2;
      color: rgba(255, 255, 255, 0.9);
      padding-left: 52px;
    }
    .subtitulo {
      font-weight: 500;
      font-size: 16px;
      color: ${CORES.ciano};
      padding-left: 52px;
      text-transform: uppercase;
    }
    .infos {
      margin-top: 10px;
      padding-left: 52px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .info-line {
      font-weight: 400;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.6);
    }
  </style>
</head>
<body>
  <div class="criativo">
    <div style="position: absolute; top: 24px; left: 0; padding: 8px 16px 8px 0; background: rgba(26, 27, 73, 0.45); border-radius: 0 8px 8px 0; z-index: 10; display: flex; align-items: center;">
      <img src="${logoUrl}" alt="Capacity Treinamentos" style="height: 56px; width: auto; margin-left: 24px;">
    </div>
    
    <div class="header">
      <div class="tag">Informativo</div>
    </div>
    
    <div class="content">
      <h1 class="nome-evento">${nomeEvento}</h1>
      <h2 class="headline">${copy.headline}</h2>
      <h3 class="subtitulo">${copy.subtitulo}</h3>
      
      <div class="infos">
        <div class="info-line">Fonte: Portal da Transparência / TCU</div>
        <div class="info-line">Capacity Studio · Inteligência em Gestão Pública</div>
      </div>
    </div>
  </div>
</body>
</html>`
}
