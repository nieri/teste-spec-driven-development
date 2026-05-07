'use strict';

const path = require('path');
const { fetchVideos } = require('../scraper');
const { downloadVideo } = require('../downloader');

function zeroPad(n, total) {
  return String(n).padStart(String(total).length, '0');
}

function clampLimit(raw) {
  const n = parseInt(raw, 10);
  if (isNaN(n) || n < 1) return 1;
  if (n > 50) return 50;
  return n;
}

async function downloadCommand(options) {
  const account = options.account.replace(/^@/, '');
  const limit = clampLimit(options.limit);
  const outputDir = options.output;

  console.log(`\nBuscando vídeos de @${account}...`);

  let videos;
  try {
    videos = await fetchVideos(account, limit);
  } catch (err) {
    console.error(`\nErro: ${err.message}`);
    process.exit(1);
  }

  if (videos.length === 0) {
    console.log(`\nNenhum vídeo encontrado na conta @${account}.`);
    process.exit(0);
  }

  console.log(`Encontrados: ${videos.length} vídeo${videos.length !== 1 ? 's' : ''}\n`);

  let downloaded = 0;
  for (let i = 0; i < videos.length; i++) {
    const video = videos[i];
    const index = zeroPad(i + 1, videos.length);
    const filename = `${account}_${index}.mp4`;
    const destPath = path.join(outputDir, filename);

    process.stdout.write(`[${i + 1}/${videos.length}] Baixando ${video.shortcode}...`);

    try {
      if (!video.url) throw new Error('URL do vídeo não disponível');
      await downloadVideo(video.url, destPath);
      process.stdout.write(' ✓\n');
      downloaded++;
    } catch (err) {
      process.stdout.write(` ✗ (${err.message})\n`);
    }
  }

  console.log(`\n✓ ${downloaded} vídeo${downloaded !== 1 ? 's' : ''} baixado${downloaded !== 1 ? 's' : ''} em ${outputDir}`);
}

module.exports = { downloadCommand };
