'use strict';

const axios = require('axios');

const IG_APP_ID = '936619743392459';

const BASE_HEADERS = {
  'x-ig-app-id': IG_APP_ID,
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  'Accept': '*/*',
  'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8',
  'Referer': 'https://www.instagram.com/',
  'Origin': 'https://www.instagram.com',
};

// Without authentication, the Instagram API returns up to 12 recent posts.
// Pagination is not available for unauthenticated requests.
async function fetchVideos(account, limit) {
  let profileData;
  try {
    const res = await axios.get(
      `https://i.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(account)}`,
      { headers: BASE_HEADERS }
    );
    profileData = res.data;
  } catch (err) {
    if (err.response?.status === 404) {
      throw new Error(`Conta @${account} não encontrada.`);
    }
    if (err.response?.status === 401 || err.response?.status === 403) {
      throw new Error(`Acesso negado ao perfil @${account}. A conta pode ser privada ou o Instagram está bloqueando requisições. Tente novamente em alguns minutos.`);
    }
    if (err.response?.status === 429) {
      throw new Error(`Limite de requisições atingido. Aguarde alguns minutos e tente novamente.`);
    }
    throw new Error(`Erro ao buscar perfil @${account}: ${err.message}`);
  }

  const user = profileData?.data?.user;
  if (!user) {
    throw new Error(`Conta @${account} não encontrada.`);
  }
  if (user.is_private) {
    throw new Error(`A conta @${account} é privada. Esta ferramenta suporta apenas contas públicas.`);
  }

  const edges = user.edge_owner_to_timeline_media?.edges || [];
  const seen = new Set();
  const videos = [];

  for (const edge of edges) {
    const node = edge.node;
    if (!node.is_video || !node.video_url) continue;
    if (seen.has(node.shortcode)) continue;
    seen.add(node.shortcode);
    videos.push({
      url: node.video_url,
      views: node.video_view_count || 0,
      likes: node.edge_media_preview_like?.count || 0,
      timestamp: node.taken_at_timestamp,
      shortcode: node.shortcode,
    });
    if (videos.length >= limit) break;
  }

  return videos;
}

module.exports = { fetchVideos };
