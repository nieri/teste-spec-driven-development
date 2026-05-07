# Proposta: Baixar Vídeos do Instagram via CLI

## Resumo

Ferramenta de linha de comando (CLI) em Node.js para baixar vídeos de contas públicas do Instagram, com suporte a categorização, ranking por visualizações e curtidas, e configuração flexível via flags.

## Problema

Não existe uma forma simples e scriptável de baixar e analisar vídeos de contas públicas do Instagram a partir do terminal. Usuários que precisam auditar conteúdo, analisar performance ou arquivar vídeos não têm uma ferramenta CLI dedicada para isso.

## Solução

Uma CLI chamada `insta-dl` que permite:
- Baixar vídeos de qualquer conta pública do Instagram
- Limitar a quantidade de vídeos baixados
- Escolher a pasta de destino
- Ver ranking dos melhores vídeos por views e likes
- Acessar ajuda completa com exemplos de uso

## Casos de Uso

1. **Baixar top vídeos de uma conta**: `insta-dl download --account nasa --limit 10`
2. **Salvar em pasta customizada**: `insta-dl download --account nasa --output ./videos/nasa`
3. **Ver ranking por views**: `insta-dl rank --account nasa --by views --limit 5`
4. **Ver ranking por likes**: `insta-dl rank --account nasa --by likes --limit 5`
5. **Ajuda e exemplos**: `insta-dl help`

## Escopo

### Incluído
- Comando `download`: baixa vídeos de conta pública
- Comando `rank`: exibe ranking de vídeos por views ou likes
- Comando `help`: exibe uso, flags e exemplos (incluindo exemplo com conta `nasa`)
- Flag `--account`: nome da conta do Instagram (sem @)
- Flag `--limit`: quantidade máxima de vídeos (padrão: 10)
- Flag `--output`: pasta de destino (padrão: `./output`)
- Flag `--by`: critério de ranking (`views` ou `likes`)
- Suporte apenas a contas públicas
- Saída dos vídeos em formato MP4

### Excluído
- Login / contas privadas
- Stories, Reels de contas privadas
- Upload ou interação com o Instagram
- Interface gráfica

## Stack

- **Runtime**: Node.js (CommonJS, conforme `package.json` existente)
- **Scraping**: `instaloader` via chamada de processo filho (Python) ou biblioteca JS equivalente como `instagram-scraper`
- **CLI**: `commander` para parsing de flags e subcomandos
- **Download HTTP**: `axios` + `fs` streams
- **Output**: pasta `./output` por padrão

## Não-objetivos

- Não é um bot de automação
- Não faz login no Instagram
- Não gerencia autenticação ou sessões
- Não processa áudio ou faz transcrição dos vídeos
