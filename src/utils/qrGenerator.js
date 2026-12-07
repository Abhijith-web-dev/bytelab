import QRCode from 'qrcode';

export const QR_COLOR_PRESETS = [
  { id: 'ink', label: 'Classic Ink', dark: '#17171c', light: '#ffffff' },
  { id: 'github', label: 'GitHub Slate', dark: '#0f172a', light: '#ffffff' },
  { id: 'emerald', label: 'Emerald Lab', dark: '#065f46', light: '#ffffff' },
  { id: 'royal', label: 'Royal Blue', dark: '#1d4ed8', light: '#ffffff' }
];

/**
 * Normalizes a student project or GitHub URL and validates http/https structure.
 * Returns { valid: true, url } or { valid: false, error }.
 */
export function normalizeProjectUrl(rawInput) {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter a GitHub repository or project URL.' };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, error: 'Only http:// and https:// URLs are supported.' };
    }
    if (!parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
      return { valid: false, error: 'Please enter a valid domain (e.g. github.com/user/repo).' };
    }
    return { valid: true, url: parsed.toString() };
  } catch {
    return { valid: false, error: 'Invalid URL format. Example: https://github.com/user/repo' };
  }
}

/**
 * Detects whether a normalized URL points to a GitHub repository.
 */
export function parseGitHubRepo(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (host !== 'github.com' && host !== 'www.github.com') {
      return { isGitHub: false, owner: null, repo: null };
    }

    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length >= 2) {
      const owner = segments[0];
      const repo = segments[1].replace(/\.git$/i, '');
      return { isGitHub: true, owner, repo };
    }
    return { isGitHub: true, owner: segments[0] || null, repo: null };
  } catch {
    return { isGitHub: false, owner: null, repo: null };
  }
}

/**
 * Generates a client-side PNG Data URL for a direct, lifelong-valid static QR code.
 */
export async function generateQrDataUrl(url, options = {}) {
  const {
    width = 512,
    margin = 2,
    darkColor = '#17171c',
    lightColor = '#ffffff',
    errorCorrectionLevel = 'H'
  } = options;

  return QRCode.toDataURL(url, {
    width,
    margin,
    errorCorrectionLevel,
    color: {
      dark: darkColor,
      light: lightColor
    }
  });
}

/**
 * Generates a crisp vector SVG string for print-ready posters and lab records.
 */
export async function generateQrSvg(url, options = {}) {
  const {
    width = 512,
    margin = 2,
    darkColor = '#17171c',
    lightColor = '#ffffff',
    errorCorrectionLevel = 'H'
  } = options;

  return QRCode.toString(url, {
    type: 'svg',
    width,
    margin,
    errorCorrectionLevel,
    color: {
      dark: darkColor,
      light: lightColor
    }
  });
}
