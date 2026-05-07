# Tasks: baixar-videos-instagram

## Setup do projeto

- [x] Instalar dependências: `commander`, `axios`, `instagram-scraper` (ou alternativa viável)
- [x] Adicionar `"bin": { "insta-dl": "./src/index.js" }` ao `package.json`
- [x] Criar estrutura de pastas: `src/commands/`

## Entry point da CLI

- [x] Criar `src/index.js` com shebang `#!/usr/bin/env node`
- [x] Configurar `commander` com nome, versão e descrição
- [x] Registrar subcomandos: `download`, `rank`, `help`

## Módulo de scraping

- [x] Criar `src/scraper.js` com função `fetchVideos(account, limit)` que retorna `[{ url, views, likes, timestamp, shortcode }]`
- [x] Tratar erro de conta não encontrada ou privada com mensagem clara

## Módulo de download

- [x] Criar `src/downloader.js` com função `downloadVideo(url, destPath)` usando `axios` stream + `fs.createWriteStream`
- [x] Garantir criação automática da pasta de destino com `fs.mkdirSync(..., { recursive: true })`

## Comando `download`

- [x] Criar `src/commands/download.js` com flags `--account`, `--limit`, `--output`
- [x] Validar que `--account` foi fornecido; erro claro se ausente
- [x] Chamar `scraper.fetchVideos` e iterar sobre resultados
- [x] Nomear arquivos como `<conta>_<index_zero_padded>.mp4`
- [x] Exibir progresso `[N/total] Baixando <shortcode>...` e `✓` ao concluir cada um
- [x] Exibir resumo final: `✓ X vídeos baixados em <pasta>`

## Comando `rank`

- [x] Criar `src/commands/rank.js` com flags `--account`, `--by`, `--limit`
- [x] Validar que `--by` aceita apenas `views` ou `likes`
- [x] Chamar `scraper.fetchVideos` e ordenar pelo critério escolhido (decrescente)
- [x] Formatar números grandes com sufixo K/M
- [x] Renderizar tabela com cabeçalho, separador e linhas alinhadas

## Comando `help` e exemplos

- [x] Criar `src/commands/help-examples.js` com texto de exemplos usando conta `nasa`
- [x] Registrar subcomando `help` que imprime os exemplos
- [x] Garantir que exemplos aparecem também na saída do `--help` global

## Testes manuais

- [x] Executar `insta-dl --help` e verificar saída
- [x] Executar `insta-dl download --account nasa --limit 5` e verificar download
- [x] Executar `insta-dl rank --account nasa --by views --limit 10` e verificar tabela
- [x] Executar `insta-dl rank --account nasa --by likes --limit 5` e verificar tabela
- [x] Testar com conta inválida e verificar mensagem de erro
