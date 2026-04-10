import { CopyGerado } from '@/src/types'
import { templateAlertaNormativo } from './alerta-normativo'

export function templateDicaPratica(copy: CopyGerado, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
    return templateAlertaNormativo(copy, logoUrl, nomeEvento, dados).replace('Informativo', 'Dica Prática')
}

export function templateDadoEstatistica(copy: CopyGerado, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
    return templateAlertaNormativo(copy, logoUrl, nomeEvento, dados).replace('Informativo', 'Dados e Estatísticas')
}

export function templatePosicionamento(copy: CopyGerado, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
    return templateAlertaNormativo(copy, logoUrl, nomeEvento, dados).replace('Informativo', 'Institucional')
}

export function templateReflexao(copy: CopyGerado, logoUrl: string, nomeEvento: string, dados: DadosFormulario): string {
    return templateAlertaNormativo(copy, logoUrl, nomeEvento, dados).replace('Informativo', 'Reflexão')
}
