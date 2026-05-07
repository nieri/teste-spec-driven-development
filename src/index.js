#!/usr/bin/env node

'use strict';

const { Command } = require('commander');
const { downloadCommand } = require('./commands/download');
const { rankCommand } = require('./commands/rank');
const { helpExamples } = require('./commands/help-examples');

const program = new Command();

program
  .name('insta-dl')
  .description('Baixa e analisa vídeos de contas públicas do Instagram')
  .version('1.0.0')
  .addHelpText('after', `
Exemplos:
  $ insta-dl download --account nasa --limit 5
  $ insta-dl download --account nasa --limit 10 --output ./meus-videos
  $ insta-dl rank --account nasa --by views --limit 10
  $ insta-dl rank --account nasa --by likes --limit 5`);

program
  .command('download')
  .description('Baixa vídeos de uma conta pública')
  .requiredOption('-a, --account <usuario>', 'Nome da conta do Instagram (sem @)')
  .option('-l, --limit <n>', 'Quantidade máxima de vídeos', '10')
  .option('-o, --output <pasta>', 'Pasta de destino dos vídeos', './output')
  .action(downloadCommand);

program
  .command('rank')
  .description('Exibe ranking de vídeos por views ou likes')
  .requiredOption('-a, --account <usuario>', 'Nome da conta do Instagram (sem @)')
  .option('-b, --by <criterio>', 'Critério de ranking: views ou likes', 'views')
  .option('-l, --limit <n>', 'Quantidade de vídeos no ranking', '10')
  .action(rankCommand);

program
  .command('help')
  .description('Mostra exemplos de uso')
  .action(helpExamples);

program.parse(process.argv);
