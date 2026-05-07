# Spec: Ranking de Vídeos

## Capacidade
Exibir ranking dos melhores vídeos de uma conta pública por views ou likes.

## Comportamento Esperado

### Fluxo principal
1. Usuário executa `insta-dl rank --account <conta> [--by views|likes] [--limit N]`
2. CLI busca metadados dos vídeos (sem baixar os arquivos)
3. Ordena por `views` ou `likes` em ordem decrescente
4. Exibe tabela com as N primeiras posições

### Campos exibidos no ranking
| Campo | Descrição |
|-------|-----------|
| Posição | Número da posição no ranking (#1, #2...) |
| Views | Total de visualizações |
| Likes | Total de curtidas |
| Shortcode | Identificador único do post |
| Data | Data de publicação (formato `YYYY-MM-DD`) |

### Formatação de números
- Views e likes acima de 1.000 exibidos com sufixo: `1.2K`, `5.4M`
- Alinhamento em colunas para facilitar leitura

### Critério padrão
- `--by` tem padrão `views` se omitido

## Critérios de Aceitação

- [ ] Ranking exibido em ordem decrescente pelo critério escolhido
- [ ] `--by views` ordena por visualizações
- [ ] `--by likes` ordena por curtidas
- [ ] Valores inválidos em `--by` geram erro com lista de opções válidas
- [ ] Números grandes formatados com sufixo (K, M)
- [ ] Tabela com cabeçalho, separador e linhas alinhadas
- [ ] Título da tabela indica conta e critério usado
- [ ] Se conta inválida ou privada: erro claro e exit code 1

## Exemplo de Saída

```bash
$ insta-dl rank --account nasa --by views --limit 5

Ranking de vídeos - @nasa (por: views) — Top 5
─────────────────────────────────────────────────────────────
#    Views      Likes    Shortcode    Data
─────────────────────────────────────────────────────────────
1    12.4M      320K     Cx1a2b3c    2024-03-15
2    8.1M       210K     Cy4d5e6f    2024-02-28
3    5.7M       180K     Cz7g8h9i    2024-01-10
4    3.2M       95K      Cw0j1k2l    2023-12-05
5    1.8M       62K      Cv3m4n5o    2023-11-20
─────────────────────────────────────────────────────────────
```
