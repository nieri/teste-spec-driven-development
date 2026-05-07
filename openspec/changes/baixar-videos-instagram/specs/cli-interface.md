# Spec: Interface CLI

## Capacidade
Fornecer uma interface de linha de comando intuitiva com subcomandos, flags e sistema de ajuda.

## Comportamento Esperado

### Subcomandos disponíveis
- `download` — baixa vídeos de uma conta
- `rank` — exibe ranking de vídeos
- `help` — exibe ajuda completa com exemplos

### Flags globais
- `--version` / `-V` — exibe a versão da ferramenta
- `--help` / `-h` — exibe ajuda do comando atual

### Flags do comando `download`
| Flag | Alias | Tipo | Padrão | Obrigatória | Descrição |
|------|-------|------|--------|-------------|-----------|
| `--account` | `-a` | string | — | Sim | Nome da conta (sem @) |
| `--limit` | `-l` | number | 10 | Não | Quantidade máxima de vídeos |
| `--output` | `-o` | string | `./output` | Não | Pasta de destino dos vídeos |

### Flags do comando `rank`
| Flag | Alias | Tipo | Padrão | Obrigatória | Descrição |
|------|-------|------|--------|-------------|-----------|
| `--account` | `-a` | string | — | Sim | Nome da conta (sem @) |
| `--by` | `-b` | string | `views` | Não | Critério: `views` ou `likes` |
| `--limit` | `-l` | number | 10 | Não | Quantidade de vídeos no ranking |

## Critérios de Aceitação

- [ ] `insta-dl --help` exibe descrição, subcomandos e flags disponíveis
- [ ] `insta-dl download --help` exibe flags específicas do download
- [ ] `insta-dl rank --help` exibe flags específicas do rank
- [ ] `insta-dl help` exibe exemplos de uso com a conta `nasa`
- [ ] Flags com erro exibem mensagem de uso e saem com exit code 1
- [ ] `--account` é obrigatória em `download` e `rank`; ausência gera erro claro
- [ ] `--by` aceita apenas `views` ou `likes`; outros valores geram erro

## Exemplo de Saída do Help

```
Usage: insta-dl <command> [options]

Baixa e analisa vídeos de contas públicas do Instagram.

Commands:
  download    Baixa vídeos de uma conta pública
  rank        Exibe ranking de vídeos por views ou likes
  help        Mostra exemplos de uso

Options:
  -V, --version  Exibe a versão
  -h, --help     Exibe ajuda

Examples:
  insta-dl download --account nasa --limit 5
  insta-dl download --account nasa --limit 10 --output ./meus-videos
  insta-dl rank --account nasa --by views --limit 10
  insta-dl rank --account nasa --by likes --limit 5
```
