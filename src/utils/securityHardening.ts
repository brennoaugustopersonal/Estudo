export interface HeadersSeguranca {
  'X-Content-Type-Options': string;
  'X-Frame-Options'?: string;
  'Referrer-Policy': string;
  'Permissions-Policy': string;
  'Cross-Origin-Opener-Policy': string;
  'Content-Security-Policy': string;
  'Strict-Transport-Security'?: string;
}

export interface OpcoesHeadersSeguranca {
  permitirIframePreview?: boolean;
}

export function obterHeadersSegurancaProducao(
  ehHttps: boolean,
  opcoes: OpcoesHeadersSeguranca = {}
): HeadersSeguranca {
  const frameAncestors = opcoes.permitirIframePreview
    ? "frame-ancestors 'self' https://aistudio.google.com https://*.google.com"
    : "frame-ancestors 'none'";

  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    frameAncestors,
    "script-src 'self' 'unsafe-inline' https://apis.google.com https://accounts.google.com https://*.firebaseapp.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    `connect-src 'self'${ehHttps ? '' : ' ws: wss:'} https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com https://api.stripe.com https://checkout.stripe.com`,
    "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com https://checkout.stripe.com https://billing.stripe.com",
  ].join('; ');

  const headers: HeadersSeguranca = {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(self)',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    'Content-Security-Policy': csp,
  };

  if (!opcoes.permitirIframePreview) {
    headers['X-Frame-Options'] = 'DENY';
  }

  if (ehHttps) {
    headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
  }

  return headers;
}

export function sanitizarTextoEntradaIA(valor: unknown, maxCaracteres = 12000): string {
  if (typeof valor !== 'string') return '';
  // Remove caracteres de controle perigosos preservando quebras de linha e tabulação
  let limpo = '';
  for (let i = 0; i < valor.length; i++) {
    const code = valor.charCodeAt(i);
    if (code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127)) {
      limpo += valor[i];
    }
  }
  const aparado = limpo.trim();
  if (aparado.length <= maxCaracteres) return aparado;
  return aparado.slice(0, maxCaracteres);
}
