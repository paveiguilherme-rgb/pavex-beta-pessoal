const headers = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
};

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return new Response('Método não permitido.', { status: 405, headers });
    }

    if (url.pathname === '/' && req.method === 'GET') {
      return new Response(null, {
        status: 302,
        headers: { ...headers, Location: '/index.html' }
      });
    }

    const response = await env.ASSETS.fetch(req);
    const out = new Response(response.body, response);

    for (const [name, value] of Object.entries(headers)) {
      out.headers.set(name, value);
    }

    if (response.ok) out.headers.set('X-Pavex-Asset', '1');
    return out;
  }
};
