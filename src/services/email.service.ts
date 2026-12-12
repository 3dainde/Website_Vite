/**
 * Appels vers l'API e-mail (Cloudflare Worker, dossier /worker).
 *  - POST /api/contact   : formulaire de contact -> support@authinteractive.com
 *  - POST /api/subscribe : inscription "Soyez prévenu à la sortie"
 *
 * L'adresse de l'API se règle avec VITE_API_URL (fichier .env).
 * Secours automatique sur Formspree (VITE_FORMSPREE_ID dans .env.local) si
 * le Worker / Brevo renvoie une erreur serveur (5xx / réseau).
 */

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
  startedAt?: number;
  elapsedMs?: number;
}

export interface SubscribePayload {
  email: string;
  consent: boolean;
  source?: string;
  honeypot?: string;
}

const API_URL: string =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://authinteractive-api.authinteractive.workers.dev' : 'http://localhost:8787');

const FORMSPREE_ID: string = import.meta.env.VITE_FORMSPREE_ID || '';

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function post(path: string, body: unknown): Promise<void> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    let message = `Erreur ${response.status}`;
    try {
      const data = await response.json();
      if (data?.error) message = data.error;
    } catch {
      /* réponse non JSON */
    }
    throw new ApiError(message, response.status);
  }
}

async function sendViaFormspree(payload: ContactPayload): Promise<void> {
  const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      _subject: `[Site] ${payload.subject} — ${payload.name}`,
      message: payload.message,
    }),
  });

  if (!response.ok) {
    throw new ApiError(`Erreur Formspree ${response.status}`, response.status);
  }
}

export async function sendContactForm(payload: ContactPayload): Promise<void> {
  try {
    await post('/api/contact', payload);
  } catch (err) {
    const isServerOrNetworkError = !(err instanceof ApiError) || err.status >= 500;
    if (isServerOrNetworkError && FORMSPREE_ID && !payload.honeypot) {
      await sendViaFormspree(payload);
      return;
    }
    throw err;
  }
}

export const subscribeNewsletter = (payload: SubscribePayload) => post('/api/subscribe', payload);
