export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Servir vídeo do R2
    if (url.pathname === '/assets/video/hypnosis-scrub-optimized.mp4') {
      try {
        const videoObject = await env.VIDEOS.get('Hypnosis(1).webm', {
          range: request.headers.get('range'),
        });

        if (!videoObject) {
          return new Response('Video not found', { status: 404 });
        }

        const headers = new Headers();
        headers.set('Content-Type', 'video/webm');
        headers.set('Cache-Control', 'public, max-age=86400');
        headers.set('Access-Control-Allow-Origin', '*');

        if (request.headers.get('range')) {
          headers.set('Accept-Ranges', 'bytes');
          headers.set('Content-Range', `bytes 0-${videoObject.size - 1}/${videoObject.size}`);
          return new Response(videoObject.body, { status: 206, headers });
        }

        return new Response(videoObject.body, { status: 200, headers });
      } catch (e) {
        console.error('R2 error:', e);
        return new Response('Error serving video', { status: 500 });
      }
    }

    // Fallback: servir arquivos estáticos normalmente
    return env.ASSETS.fetch(request);
  },
};
