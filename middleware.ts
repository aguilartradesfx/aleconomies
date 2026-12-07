import { NextResponse, type NextRequest } from 'next/server'

/**
 * Sitio en pausa: cada ruta responde 503 con un aviso de "fuera de servicio".
 * Para reactivar el sitio, cambiar a `false` (o borrar este archivo) y desplegar.
 */
const SITIO_EN_PAUSA = true

const HTML = `<!DOCTYPE html>
<html lang="es-CR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sitio fuera de servicio</title>
<link rel="icon" href="/icon.png">
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body { height: 100%; margin: 0; }
  body {
    display: grid;
    place-items: center;
    padding: 24px;
    background: radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.14), transparent 60%), #0E1218;
    color: #ECECEF;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  main {
    max-width: 460px;
    padding: 40px 32px;
    text-align: center;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.10);
    border-radius: 20px;
  }
  .dot {
    display: inline-block;
    width: 8px; height: 8px;
    margin-bottom: 20px;
    border-radius: 50%;
    background: #A78BFA;
    box-shadow: 0 0 16px rgba(139, 92, 246, 0.6);
  }
  h1 {
    margin: 0 0 12px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 28px;
    font-weight: 500;
    line-height: 1.2;
  }
  p {
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
    color: rgba(236, 236, 239, 0.72);
  }
</style>
</head>
<body>
  <main>
    <span class="dot" aria-hidden="true"></span>
    <h1>Sitio fuera de servicio</h1>
    <p>Este sitio se encuentra temporalmente fuera de servicio. Le agradecemos su comprensión.</p>
  </main>
</body>
</html>`

export function middleware(request: NextRequest) {
  if (!SITIO_EN_PAUSA) return NextResponse.next()

  const headers = { 'Retry-After': '86400', 'Cache-Control': 'no-store' }

  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Servicio no disponible' }, { status: 503, headers })
  }

  return new NextResponse(HTML, {
    status: 503,
    headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
  })
}

export const config = {
  // Todo excepto assets internos de Next y el favicon
  matcher: ['/((?!_next/static|_next/image|icon.png|favicon.ico|apple-icon.png).*)'],
}
