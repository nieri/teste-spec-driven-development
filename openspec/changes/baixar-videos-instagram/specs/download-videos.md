# Spec: Download de Vídeos

## Capacidade
Baixar vídeos de contas públicas do Instagram para uma pasta local.

## Comportamento Esperado

### Fluxo principal
1. Usuário executa `insta-dl download --account <conta> [--limit N] [--output <pasta>]`
2. CLI busca os N vídeos mais recentes da conta via scraping
3. Para cada vídeo, faz download e salva como `<output>/<conta>_<index>.mp4`
4. Exibe progresso durante o download (ex: `[3/10] Baixando vídeo...`)
5. Ao finalizar, exibe resumo: quantidade baixada e pasta de destino

### Nomeação dos arquivos
- Padrão: `<conta>_<index_com_zero_padding>.mp4`
- Exemplo para `nasa`, 10 vídeos: `nasa_01.mp4`, `nasa_02.mp4`, ..., `nasa_10.mp4`

### Criação da pasta de output
- Se a pasta não existir, deve ser criada automaticamente
- Subpastas são suportadas (ex: `./videos/nasa/2024`)

### Limites
- Valor padrão de `--limit`: 10
- Valores aceitos: inteiros positivos de 1 a 50
- Valores fora do range geram aviso mas são clampados (ex: 0 → 1, 100 → 50)

## Critérios de Aceitação

- [ ] Vídeos são salvos na pasta `./output` por padrão
- [ ] Flag `--output` redireciona para pasta customizada
- [ ] Pasta de destino é criada automaticamente se não existir
- [ ] Apenas vídeos são baixados (posts de foto são ignorados)
- [ ] Progresso exibido por vídeo: `[N/total] Baixando <shortcode>...`
- [ ] Ao finalizar: `✓ X vídeos baixados em <pasta>`
- [ ] Se conta não existe ou é privada: mensagem de erro e exit code 1
- [ ] Se nenhum vídeo encontrado: mensagem informativa e exit code 0
- [ ] Arquivos nomeados como `<conta>_<index>.mp4` com zero-padding

## Exemplo de Execução

```bash
$ insta-dl download --account nasa --limit 5

Buscando vídeos de @nasa...
Encontrados: 5 vídeos

[1/5] Baixando Cx1a2b3c... ✓
[2/5] Baixando Cy4d5e6f... ✓
[3/5] Baixando Cz7g8h9i... ✓
[4/5] Baixando Cw0j1k2l... ✓
[5/5] Baixando Cv3m4n5o... ✓

✓ 5 vídeos baixados em ./output
```
