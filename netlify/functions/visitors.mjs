import { getStore } from '@netlify/blobs';

const STORE_NAME = 'portfolio';
const KEY = 'visits';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  });

export default async (request) => {
  if (request.method !== 'GET') {
    return json({ error: 'method_not_allowed' }, 405);
  }

  try {
    const store = getStore(STORE_NAME);
    const current = Number(await store.get(KEY)) || 0;
    const count = current + 1;

    await store.set(KEY, String(count));

    return json({ count });
  } catch (error) {
    // Le compteur est un détail : en cas d'incident, on renvoie une erreur
    // que le front ignore silencieusement.
    console.error('visitors function failed:', error);
    return json({ error: 'unavailable' }, 503);
  }
};
