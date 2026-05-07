'use strict';

function helpExamples() {
  console.log(`
Exemplos de uso — insta-dl
══════════════════════════════════════════════════════════════

  Baixar os 5 vídeos mais recentes da conta @nasa:
    insta-dl download --account nasa --limit 5

  Baixar 10 vídeos e salvar em pasta customizada:
    insta-dl download --account nasa --limit 10 --output ./videos/nasa

  Ver ranking dos 10 vídeos com mais visualizações de @nasa:
    insta-dl rank --account nasa --by views --limit 10

  Ver ranking dos 5 vídeos com mais curtidas de @nasa:
    insta-dl rank --account nasa --by likes --limit 5

  Copie e cole qualquer comando acima para testar imediatamente!

══════════════════════════════════════════════════════════════

Flags disponíveis:

  download:
    -a, --account <usuario>   Nome da conta (sem @)          [obrigatório]
    -l, --limit <n>           Quantidade de vídeos            [padrão: 10]
    -o, --output <pasta>      Pasta de destino        [padrão: ./output]

  rank:
    -a, --account <usuario>   Nome da conta (sem @)          [obrigatório]
    -b, --by <criterio>       views ou likes               [padrão: views]
    -l, --limit <n>           Itens no ranking               [padrão: 10]
`);
}

module.exports = { helpExamples };
