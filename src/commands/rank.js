'use strict';

const { fetchVideos } = require('../scraper');

function formatNumber(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}

function formatDate(timestamp) {
  return new Date(timestamp * 1000).toISOString().slice(0, 10);
}

function clampLimit(raw) {
  const n = parseInt(raw, 10);
  if (isNaN(n) || n < 1) return 1;
  if (n > 50) return 50;
  return n;
}

async function rankCommand(options) {
  const account = options.account.replace(/^@/, '');
  const by = options.by.toLowerCase();
  const limit = clampLimit(options.limit);

  if (by !== 'views' && by !== 'likes') {
    console.error(`\nErro: --by deve ser "views" ou "likes". Valor recebido: "${options.by}"`);
    process.exit(1);
  }

  console.log(`\nBuscando metadados de @${account}...`);

  let videos;
  try {
    videos = await fetchVideos(account, 50);
  } catch (err) {
    console.error(`\nErro: ${err.message}`);
    process.exit(1);
  }

  if (videos.length === 0) {
    console.log(`\nNenhum vídeo encontrado na conta @${account}.`);
    process.exit(0);
  }

  videos.sort((a, b) => b[by] - a[by]);
  const top = videos.slice(0, limit);

  const colWidths = { rank: 4, views: 10, likes: 9, shortcode: 13, date: 10 };
  const sep = '─'.repeat(Object.values(colWidths).reduce((s, w) => s + w + 2, 1));

  console.log(`\nRanking de vídeos - @${account} (por: ${by}) — Top ${top.length}`);
  console.log(sep);
  console.log(
    `${'#'.padEnd(colWidths.rank)}  ${'Views'.padEnd(colWidths.views)}  ${'Likes'.padEnd(colWidths.likes)}  ${'Shortcode'.padEnd(colWidths.shortcode)}  ${'Data'}`
  );
  console.log(sep);

  top.forEach((v, i) => {
    console.log(
      `${String(i + 1).padEnd(colWidths.rank)}  ${formatNumber(v.views).padEnd(colWidths.views)}  ${formatNumber(v.likes).padEnd(colWidths.likes)}  ${String(v.shortcode).padEnd(colWidths.shortcode)}  ${formatDate(v.timestamp)}`
    );
  });

  console.log(sep);
}

module.exports = { rankCommand };
