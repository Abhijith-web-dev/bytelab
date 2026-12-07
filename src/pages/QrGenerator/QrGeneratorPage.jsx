import React, { useState, useEffect, useMemo } from 'react';
import {
  QrCode,
  Download,
  Copy,
  Check,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  Trash2,
  Link2,
  GitBranch,
  FileImage,
  FileCode
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { useSEO } from '../../hooks/useSEO.js';
import {
  QR_COLOR_PRESETS,
  normalizeProjectUrl,
  parseGitHubRepo,
  generateQrDataUrl,
  generateQrSvg
} from '../../utils/qrGenerator.js';

const HISTORY_STORAGE_KEY = 'bytelab_qr_history';

const SAMPLE_LINKS = [
  { label: 'Portfolio App', title: 'Abhijith S Portfolio', url: 'https://abhijith-dev-io.web.app/' },
  { label: 'GitHub Repo', title: 'Student Grade Tracker', url: 'https://github.com/username/python-grade-tracker' },
  { label: 'Live Demo', title: 'ByteLab Web App', url: 'https://bytelab-lms.sparklabinfo1.workers.dev' }
];

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function QrGeneratorPage() {
  useSEO({
    title: 'Lifetime Project & GitHub QR Code Generator | ByteLab',
    description:
      'Generate permanent, lifetime-valid QR codes for your GitHub repository or student project link. 100% client-side, zero redirects, and free forever.'
  });

  const [rawUrl, setRawUrl] = useState('https://abhijith-dev-io.web.app/');
  const [projectTitle, setProjectTitle] = useState('');
  const [darkColor, setDarkColor] = useState('#17171c');
  const [lightColor, setLightColor] = useState('#ffffff');
  const [errorLevel, setErrorLevel] = useState('H');
  const [size, setSize] = useState(512);

  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrSvg, setQrSvg] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [history, setHistory] = useState(loadHistory);

  const normalized = useMemo(() => normalizeProjectUrl(rawUrl), [rawUrl]);
  const githubInfo = useMemo(
    () => (normalized.valid ? parseGitHubRepo(normalized.url) : { isGitHub: false, owner: null, repo: null }),
    [normalized]
  );

  useEffect(() => {
    let active = true;
    if (!normalized.valid) {
      setQrDataUrl('');
      setQrSvg('');
      return () => { active = false; };
    }

    const opts = {
      width: size,
      margin: 2,
      darkColor,
      lightColor,
      errorCorrectionLevel: errorLevel
    };

    Promise.all([
      generateQrDataUrl(normalized.url, opts),
      generateQrSvg(normalized.url, opts)
    ])
      .then(([pngUrl, svgMarkup]) => {
        if (!active) return;
        setQrDataUrl(pngUrl);
        setQrSvg(svgMarkup);
      })
      .catch(() => {
        if (!active) return;
        setQrDataUrl('');
        setQrSvg('');
      });

    return () => {
      active = false;
    };
  }, [normalized, size, darkColor, lightColor, errorLevel]);

  const saveToHistory = (url, title) => {
    const entry = {
      url,
      title: title.trim() || (githubInfo.repo ? `${githubInfo.owner}/${githubInfo.repo}` : 'Student Project'),
      createdAt: new Date().toISOString()
    };
    setHistory((prev) => {
      const next = [entry, ...prev.filter((item) => item.url !== url)].slice(0, 8);
      try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const getFileSlug = () => {
    if (projectTitle.trim()) {
      return projectTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project-qr';
    }
    if (githubInfo.repo) return `${githubInfo.repo}-qr`;
    return 'bytelab-project-qr';
  };

  const handleDownloadPng = async () => {
    if (!qrDataUrl || !normalized.valid) return;
    saveToHistory(normalized.url, projectTitle);

    const trimmedTitle = projectTitle.trim();
    if (!trimmedTitle) {
      const link = document.createElement('a');
      link.href = qrDataUrl;
      link.download = `${getFileSlug()}.png`;
      link.click();
      toast.success('PNG QR code downloaded!');
      return;
    }

    // Render a print-ready Project Card with title and direct URL caption
    const img = new Image();
    img.onload = () => {
      const pad = 40;
      const footerHeight = 96;
      const canvas = document.createElement('canvas');
      canvas.width = size + pad * 2;
      canvas.height = size + pad * 2 + footerHeight;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = lightColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(img, pad, pad, size, size);

      ctx.fillStyle = darkColor;
      ctx.textAlign = 'center';
      ctx.font = 'bold 26px system-ui, -apple-system, sans-serif';
      ctx.fillText(trimmedTitle.slice(0, 42), canvas.width / 2, size + pad + 42);

      ctx.fillStyle = '#52525b';
      ctx.font = '15px monospace';
      const displayUrl = normalized.url.length > 52 ? `${normalized.url.slice(0, 49)}...` : normalized.url;
      ctx.fillText(displayUrl, canvas.width / 2, size + pad + 74);

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `${getFileSlug()}-card.png`;
      link.click();
      toast.success('Project QR Card (PNG) downloaded!');
    };
    img.src = qrDataUrl;
  };

  const handleDownloadSvg = () => {
    if (!qrSvg || !normalized.valid) return;
    saveToHistory(normalized.url, projectTitle);

    const blob = new Blob([qrSvg], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `${getFileSlug()}.svg`;
    link.click();
    URL.revokeObjectURL(objectUrl);
    toast.success('Vector SVG QR code downloaded!');
  };

  const handleCopyUrl = async () => {
    if (!normalized.valid) return;
    try {
      await navigator.clipboard.writeText(normalized.url);
      setCopiedUrl(true);
      toast.success('Direct project URL copied!');
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      toast.error('Could not copy URL automatically.');
    }
  };

  const handleCopyImage = async () => {
    if (!qrDataUrl || !window.ClipboardItem) {
      toast.info('Use Download PNG or SVG to save your QR code.');
      return;
    }
    try {
      const res = await fetch(qrDataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
      toast.success('QR code image copied to clipboard!');
    } catch {
      toast.info('Clipboard image copy is blocked in this browser — use Download PNG.');
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {}
    toast.success('QR history cleared.');
  };

  return (
    <div className="flex-1 bg-[#fafafa]">
      {/* Hero Header */}
      <section className="w-full bg-white border-b border-[#e5e5e5] py-12 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eeece7]/70 border border-[#d9d9dd] text-[12px] font-medium text-[#17171c]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Direct Static Encoding • Valid Lifelong • $0 Cost</span>
            </div>
            <h1 className="text-[30px] sm:text-[40px] font-bold tracking-tight text-[#17171c] leading-tight">
              Student Project &amp; GitHub QR Generator
            </h1>
            <p className="text-[15px] text-[#525252] leading-relaxed">
              Turn any GitHub repository or live project URL into a permanent, scan-ready QR code for lab records, project expos, resumes, and presentations. Encodes your direct link with zero redirect servers—so it stays valid for life.
            </p>
          </div>

          <div className="p-4 rounded-[14px] bg-[#17171c] text-white border border-[#2e2e38] max-w-sm space-y-2 shrink-0">
            <div className="flex items-center gap-2 text-[12px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Why Lifetime Valid?</span>
            </div>
            <p className="text-[12.5px] text-[#d4d4d8] leading-relaxed">
              Your QR matrix stores the exact <code className="text-white bg-white/10 px-1 rounded">https://github.com/...</code> URL directly. No expiring short-links, no paywalls, and no server dependency.
            </p>
          </div>
        </div>
      </section>

      {/* Main Generator Workspace */}
      <section className="max-w-[1200px] mx-auto py-10 px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Inputs & Customization */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[16px] border border-[#e5e5e5] p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-[18px] font-semibold text-[#17171c] flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-[#ff7759]" />
                  <span>1. Project or GitHub Repository Link</span>
                </h2>
                {githubInfo.isGitHub && (
                  <Badge variant="co" className="bg-emerald-50 text-emerald-700 border-emerald-200 inline-flex items-center gap-1">
                    <GitBranch className="w-3 h-3" />
                    <span>
                      {githubInfo.repo ? `GitHub: ${githubInfo.owner}/${githubInfo.repo}` : 'GitHub Profile Detected'}
                    </span>
                  </Badge>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="qr-url-input" className="block text-[13px] font-medium text-[#525252]">
                  Repository or Project URL
                </label>
                <input
                  id="qr-url-input"
                  type="text"
                  value={rawUrl}
                  onChange={(e) => setRawUrl(e.target.value)}
                  placeholder="https://github.com/username/project-repo"
                  className="w-full px-4 py-3 rounded-[12px] border border-[#d9d9dd] bg-[#fafafa] focus:bg-white focus:border-[#17171c] focus:outline-none text-[14px] font-mono text-[#17171c] transition-colors"
                />
                {!normalized.valid ? (
                  <p className="text-[12px] text-rose-600">{normalized.error}</p>
                ) : (
                  <div className="flex items-center justify-between text-[12px] text-[#75758a] flex-wrap gap-2">
                    <span className="truncate">
                      Encoded URL: <strong className="text-[#17171c] font-mono">{normalized.url}</strong>
                    </span>
                    <a
                      href={normalized.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#17171c] hover:underline font-medium"
                    >
                      <span>Test Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              {/* Quick Sample Chips */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11.5px] font-mono uppercase tracking-wider text-[#75758a]">Examples:</span>
                {SAMPLE_LINKS.map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => {
                      setRawUrl(sample.url);
                      setProjectTitle(sample.title);
                    }}
                    className="px-2.5 py-1 rounded-full bg-[#eeece7]/60 hover:bg-[#eeece7] text-[12px] font-medium text-[#17171c] transition-colors cursor-pointer"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-[#f0f0f0]">
                <label htmlFor="qr-title-input" className="block text-[13px] font-medium text-[#525252]">
                  Project Title / Caption <span className="text-[#93939f] font-normal">(optional — added to downloaded PNG card)</span>
                </label>
                <input
                  id="qr-title-input"
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Smart Attendance System — Team Alpha"
                  maxLength={50}
                  className="w-full px-4 py-2.5 rounded-[12px] border border-[#d9d9dd] bg-[#fafafa] focus:bg-white focus:border-[#17171c] focus:outline-none text-[14px] text-[#17171c] transition-colors"
                />
              </div>
            </div>

            {/* Customization Card */}
            <div className="bg-white rounded-[16px] border border-[#e5e5e5] p-6 shadow-xs space-y-5">
              <h2 className="text-[18px] font-semibold text-[#17171c]">2. Style &amp; Print Settings</h2>

              <div className="space-y-2">
                <span className="block text-[13px] font-medium text-[#525252]">Color Theme</span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {QR_COLOR_PRESETS.map((preset) => {
                    const active = darkColor === preset.dark && lightColor === preset.light;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setDarkColor(preset.dark);
                          setLightColor(preset.light);
                        }}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[12.5px] font-medium transition-all cursor-pointer ${
                          active
                            ? 'border-[#17171c] bg-[#17171c] text-white'
                            : 'border-[#d9d9dd] bg-white text-[#17171c] hover:border-[#17171c]'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/40"
                          style={{ backgroundColor: preset.dark }}
                        />
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label htmlFor="qr-size-select" className="block text-[13px] font-medium text-[#525252]">
                    Export Resolution
                  </label>
                  <select
                    id="qr-size-select"
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#d9d9dd] bg-[#fafafa] text-[13.5px] text-[#17171c] focus:outline-none focus:border-[#17171c]"
                  >
                    <option value={256}>256 × 256 px (Compact)</option>
                    <option value={512}>512 × 512 px (Standard HD)</option>
                    <option value={1024}>1024 × 1024 px (Poster Print)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="qr-ecc-select" className="block text-[13px] font-medium text-[#525252]">
                    Error Correction Resilience
                  </label>
                  <select
                    id="qr-ecc-select"
                    value={errorLevel}
                    onChange={(e) => setErrorLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#d9d9dd] bg-[#fafafa] text-[13.5px] text-[#17171c] focus:outline-none focus:border-[#17171c]"
                  >
                    <option value="M">Medium (15% recovery)</option>
                    <option value="Q">Quartile (25% recovery)</option>
                    <option value="H">High (30% — Best for Print)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Recent Local History */}
            {history.length > 0 && (
              <div className="bg-white rounded-[16px] border border-[#e5e5e5] p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-semibold text-[#17171c]">Recent Project QR Codes</h2>
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="inline-flex items-center gap-1 text-[12px] text-[#75758a] hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {history.map((item) => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() => {
                        setRawUrl(item.url);
                        setProjectTitle(item.title);
                      }}
                      className="w-full text-left p-3 rounded-[10px] border border-[#e5e5e5] hover:border-[#17171c] bg-[#fafafa] hover:bg-white transition-all flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold text-[#17171c] truncate">{item.title}</div>
                        <div className="text-[12px] font-mono text-[#75758a] truncate">{item.url}</div>
                      </div>
                      <span className="text-[11px] font-mono text-[#75758a] shrink-0">Load →</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Preview & Export */}
          <div className="lg:col-span-5 lg:sticky lg:top-[80px]">
            <div className="bg-white rounded-[18px] border border-[#e5e5e5] p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-mono uppercase tracking-wider text-[#75758a] font-semibold">
                  Live QR Preview
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Lifelong Valid</span>
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-6 rounded-[14px] bg-[#fafafa] border border-[#e5e5e5] min-h-[290px] space-y-3">
                {qrDataUrl && normalized.valid ? (
                  <>
                    <div className="p-3 rounded-[14px] bg-white shadow-xs border border-[#e5e5e5]">
                      <img
                        src={qrDataUrl}
                        alt={`QR code for ${normalized.url}`}
                        className="w-[210px] h-[210px] object-contain"
                      />
                    </div>
                    {projectTitle.trim() && (
                      <div className="text-center space-y-0.5 max-w-full px-2">
                        <div className="text-[15px] font-semibold text-[#17171c] truncate">
                          {projectTitle.trim()}
                        </div>
                        <div className="text-[11.5px] font-mono text-[#75758a] truncate">
                          {normalized.url}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center space-y-2 text-[#75758a]">
                    <QrCode className="w-10 h-10 mx-auto opacity-40" />
                    <p className="text-[13px]">Enter a valid GitHub or project URL to preview your QR code.</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleDownloadPng}
                  disabled={!qrDataUrl || !normalized.valid}
                  className="w-full"
                >
                  <FileImage className="w-4 h-4" />
                  <span>{projectTitle.trim() ? 'Download Card PNG' : 'Download PNG'}</span>
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  onClick={handleDownloadSvg}
                  disabled={!qrSvg || !normalized.valid}
                  className="w-full"
                >
                  <FileCode className="w-4 h-4" />
                  <span>Download SVG</span>
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  disabled={!normalized.valid}
                  className="px-3 py-2 rounded-[10px] border border-[#e5e5e5] hover:border-[#17171c] text-[13px] font-medium text-[#17171c] flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUrl ? 'Copied!' : 'Copy Link'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyImage}
                  disabled={!qrDataUrl || !normalized.valid}
                  className="px-3 py-2 rounded-[10px] border border-[#e5e5e5] hover:border-[#17171c] text-[13px] font-medium text-[#17171c] flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Copy QR Image</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
