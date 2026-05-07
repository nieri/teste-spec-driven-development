# Design Técnico: Baixar Vídeos do Instagram via CLI

## Arquitetura Geral

```
┌─────────────────────────────────────────────────────────────┐
│                        insta-dl CLI                         │
│                      (src/index.js)                         │
└──────────────┬──────────────────────────┬───────────────────┘
               │                          │
       ┌───────▼────────┐        ┌────────▼────────┐
       │  Commander.js  │        │   Help Command  │
       │  (arg parser)  │        │  (exemplos uso) │
       └───────┬────────┘        └─────────────────┘
               │
       ┌───────┴────────────────────┐
       │                            │
┌──────▼──────┐             ┌───────▼──────┐
│  download   │             │     rank     │
│  command    │             │   command    │
└──────┬──────┘             └───────┬──────┘
       │                            │
       ▼                            ▼
┌─────────────────────────────────────────┐
│           instagram-scraper             │
│     (busca metadados + URLs dos         │
│      vídeos via scraping público)       │
└───────────────────┬─────────────────────┘
                    │
          ┌─────────┴─────────┐
          │                   │
   ┌──────▼──────┐    ┌───────▼──────┐
   │  Downloader │    │   Ranker     │
   │  (axios +   │    │  (sort por   │
   │  fs stream) │    │  views/likes)│
   └──────┬──────┘    └──────────────┘
          │
   ┌──────▼──────┐
   │  ./output/  │
   │  (ou --output)│
   └─────────────┘
```

## Módulos

### `src/index.js` — Entry point da CLI
- Inicializa `commander`
- Registra subcomandos: `download`, `rank`, `help`
- Define versão e descrição global

### `src/commands/download.js` — Comando de download
- Recebe: `--account`, `--limit`, `--output`
- Chama o scraper para obter lista de vídeos
- Para cada vídeo: faz download via stream HTTP e salva em `<output>/<account>_<index>.mp4`
- Exibe progresso no terminal

### `src/commands/rank.js` — Comando de ranking
- Recebe: `--account`, `--limit`, `--by`
- Chama o scraper para obter metadados
- Ordena por `views` ou `likes` (decrescente)
- Exibe tabela no terminal com: posição, título, views, likes, URL

### `src/commands/help-examples.js` — Exemplos de uso
- Texto estático com exemplos usando conta `nasa`
- Integrado ao `--help` do commander e ao subcomando `help`

### `src/scraper.js` — Camada de scraping
- Usa `instagram-scraper` (npm) para buscar posts públicos
- Filtra apenas posts do tipo vídeo
- Retorna array de objetos: `{ url, views, likes, timestamp, shortcode }`
- Limite de posts buscados controlado por parâmetro

### `src/downloader.js` — Download de arquivos
- Recebe URL de vídeo e caminho de destino
- Usa `axios` com `responseType: 'stream'`
- Pipe para `fs.createWriteStream`
- Garante criação da pasta de destino com `fs.mkdirSync`

## Estrutura de Arquivos

```
src/
├── index.js              # Entry point + CLI setup
├── scraper.js            # Scraping do Instagram
├── downloader.js         # Download de vídeos
└── commands/
    ├── download.js       # Comando download
    ├── rank.js           # Comando rank
    └── help-examples.js  # Exemplos de uso
output/                   # Pasta padrão de saída (criada em runtime)
```

## Interface da CLI

```bash
# Estrutura geral
insta-dl <comando> [flags]

# Baixar vídeos
insta-dl download --account <usuario> [--limit <n>] [--output <pasta>]

# Ranking de vídeos
insta-dl rank --account <usuario> --by <views|likes> [--limit <n>]

# Ajuda geral
insta-dl help
insta-dl --help

# Exemplo de uso (mostrado no help)
insta-dl download --account nasa --limit 5
insta-dl rank --account nasa --by views --limit 10
```

## Saída do Comando `rank`

```
Ranking de vídeos - @nasa (por: views)
─────────────────────────────────────────────────────────────
#   Views       Likes    Shortcode    Data
─────────────────────────────────────────────────────────────
1   12.4M       320K     Cx1a2b3c     2024-03-15
2   8.1M        210K     Cy4d5e6f     2024-02-28
3   5.7M        180K     Cz7g8h9i     2024-01-10
─────────────────────────────────────────────────────────────
```

## Dependências

| Pacote               | Uso                              |
|----------------------|----------------------------------|
| `commander`          | Parsing de subcomandos e flags   |
| `axios`              | Download HTTP de vídeos          |
| `instagram-scraper`  | Scraping de posts públicos       |

## Tratamento de Erros

- Conta não encontrada ou privada → mensagem clara e exit code 1
- Pasta de output sem permissão de escrita → mensagem de erro + sugestão
- Limite de rate do Instagram → mensagem com orientação de retry
- Nenhum vídeo encontrado na conta → mensagem informativa, sem erro fatal

## Configuração do `package.json`

```json
{
  "bin": {
    "insta-dl": "./src/index.js"
  }
}
```

O entry point deve ter `#!/usr/bin/env node` como primeira linha para ser executável.
