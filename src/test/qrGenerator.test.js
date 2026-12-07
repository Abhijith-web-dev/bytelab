import { describe, it, expect } from 'vitest';
import {
  normalizeProjectUrl,
  parseGitHubRepo,
  generateQrDataUrl,
  generateQrSvg
} from '../utils/qrGenerator.js';

describe('Project & GitHub QR Code Generator Utility', () => {
  it('normalizes bare URLs and validates http/https protocols', () => {
    const bare = normalizeProjectUrl('abhijith-dev-io.web.app');
    expect(bare.valid).toBe(true);
    expect(bare.url).toBe('https://abhijith-dev-io.web.app/');

    const full = normalizeProjectUrl('  https://abhijith-dev-io.web.app/  ');
    expect(full.valid).toBe(true);
    expect(full.url).toBe('https://abhijith-dev-io.web.app/');

    expect(normalizeProjectUrl('').valid).toBe(false);
    expect(normalizeProjectUrl('not-a-domain').valid).toBe(false);
    expect(normalizeProjectUrl('ftp://abhijith-dev-io.web.app/').valid).toBe(false);
  });

  it('detects GitHub repository owner and repo name accurately', () => {
    const gh = parseGitHubRepo('https://github.com/student/python-project.git');
    expect(gh).toEqual({
      isGitHub: true,
      owner: 'student',
      repo: 'python-project'
    });

    const nonGh = parseGitHubRepo('https://abhijith-dev-io.web.app/');
    expect(nonGh).toEqual({
      isGitHub: false,
      owner: null,
      repo: null
    });
  });

  it('generates direct static PNG data URL and SVG markup client-side', async () => {
    const targetUrl = 'https://abhijith-dev-io.web.app/';
    const pngUrl = await generateQrDataUrl(targetUrl, { width: 256 });
    expect(pngUrl).toMatch(/^data:image\/png;base64,/);

    const svg = await generateQrSvg(targetUrl, { width: 256 });
    expect(svg).toContain('<svg');
    expect(svg).toContain('</svg>');
  });
});
