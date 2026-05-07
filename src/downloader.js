'use strict';

const axios = require('axios');
const fs = require('fs');
const path = require('path');

async function downloadVideo(url, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });

  const response = await axios.get(url, {
    responseType: 'stream',
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    },
    timeout: 60000,
  });

  await new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(destPath);
    response.data.pipe(writer);
    writer.on('finish', resolve);
    writer.on('error', reject);
  });
}

module.exports = { downloadVideo };
