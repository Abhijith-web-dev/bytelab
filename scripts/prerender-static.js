import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://bytelab-lms.sparklabinfo1.workers.dev';
const DIST_DIR = path.join(process.cwd(), 'dist');

const SHARED_HEADER = `
      <header class="initial-shell-header">
        <a href="/" class="initial-shell-brand">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff7759" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
          <span>ByteLab</span>
        </a>
        <nav class="initial-shell-nav" aria-label="Primary navigation">
          <a href="/courses/python-programming">Curriculum</a>
          <a href="/practice">Practice Lab</a>
          <a href="/tests">Unit Tests</a>
          <a href="/qr-generator">QR Generator</a>
          <a href="/docs">Docs</a>
          <a href="/privacy">Privacy</a>
        </nav>
      </header>`;

const NOSCRIPT_NOTICE = `
        <noscript>
          <div class="initial-noscript">
            <strong>JavaScript is required for interactive Python 3.11 execution:</strong> Enable JavaScript to run Pyodide WebAssembly code cells, unit quizzes, and progress tracking in ByteLab.
          </div>
        </noscript>`;

const ROUTES = [
  {
    outFile: path.join(DIST_DIR, 'courses', 'index.html'),
    urlPath: '/courses',
    title: 'Courses – ByteLab Python 3.11 Lab for Saveetha',
    description:
      'Explore ByteLab courses for Saveetha Engineering College, featuring the 46-day Python Programming (19AI301 / CS3301) WebAssembly track.',
    bodyHtml: `${SHARED_HEADER}
      <main class="initial-shell-main">
        <h1 class="initial-shell-h1">ByteLab Courses — Saveetha Engineering College</h1>
        <p class="initial-shell-lead">
          Browser-native Python 3.11 WebAssembly (Pyodide) courses aligned to Anna University &amp; Saveetha Engineering College syllabi.
        </p>
        <section aria-labelledby="courses-heading">
          <h2 id="courses-heading" style="font-size: 18px; margin: 0 0 12px;">Available Curriculum Tracks</h2>
          <ol class="initial-shell-units">
            <li class="initial-shell-unit">
              <h2><a href="/courses/python-programming">Python Programming (19AI301 / CS3301) — 46-Day Track</a></h2>
              <p>5 structured units covering algorithmic problem solving, conditionals, loops, functions, recursion, strings, lists, tuples, dictionaries, and file/module handling.</p>
            </li>
          </ol>
        </section>${NOSCRIPT_NOTICE}
      </main>`
  },
  {
    outFile: path.join(DIST_DIR, 'courses', 'python-programming', 'index.html'),
    urlPath: '/courses/python-programming',
    title: 'Python Programming (19AI301/CS3301) – ByteLab',
    description:
      'Complete 5-unit, 46-day Python 3.11 curriculum for Saveetha (19AI301 / CS3301) with in-browser Pyodide execution and unit tests.',
    bodyHtml: `${SHARED_HEADER}
      <main class="initial-shell-main">
        <h1 class="initial-shell-h1">Python Programming (19AI301 / CS3301) — 5-Unit Curriculum</h1>
        <p class="initial-shell-lead">
          46 structured lecture days mapped to CO1–CO5 outcomes for Saveetha Engineering College students, powered by in-browser Python 3.11 (Pyodide).
        </p>
        <section aria-labelledby="units-heading">
          <h2 id="units-heading" style="font-size: 18px; margin: 0 0 12px;">Course Units</h2>
          <ol class="initial-shell-units">
            <li class="initial-shell-unit">
              <h2><a href="/courses/python-programming/unit/unit-01">Unit I: Problem Solving &amp; Python Basics (Days 1–12)</a></h2>
              <p>Algorithmic problem solving, flowcharts, pseudocode, Python interpreter, variables, expressions, and statements.</p>
            </li>
            <li class="initial-shell-unit">
              <h2><a href="/courses/python-programming/unit/unit-02">Unit II: Conditionals &amp; Loops (Days 13–20)</a></h2>
              <p>Boolean logic, chained and nested conditionals, while/for iteration, break, continue, and pass control flow.</p>
            </li>
            <li class="initial-shell-unit">
              <h2><a href="/courses/python-programming/unit/unit-03">Unit III: Functions, Recursion &amp; Strings (Days 21–26)</a></h2>
              <p>Function definitions, parameters, return values, scope, recursion, string slicing, and string methods.</p>
            </li>
            <li class="initial-shell-unit">
              <h2><a href="/courses/python-programming/unit/unit-04">Unit IV: Lists, Tuples &amp; Dictionaries (Days 27–36)</a></h2>
              <p>Mutability, list comprehensions, tuple packing/unpacking, dictionaries, and sorting algorithms (Selection, Bubble, Merge).</p>
            </li>
            <li class="initial-shell-unit">
              <h2><a href="/courses/python-programming/unit/unit-05">Unit V: Files, Modules &amp; Packages (Days 37–46)</a></h2>
              <p>File I/O, format operators, command-line arguments, exception handling, modules, packages, NumPy, and Pandas.</p>
            </li>
          </ol>
        </section>${NOSCRIPT_NOTICE}
      </main>`
  }
];

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function renderRouteHtml(templateHtml, route) {
  const canonicalUrl = `${BASE_URL}${route.urlPath}`;
  const safeTitle = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  // Replace the inner content of <div id="root" ...>...</div> while keeping Vite's <script> tags intact
  html = html.replace(
    /(<div\s+id="root"[^>]*>)[\s\S]*?(<\/div>\s*<script\s+type="module")/i,
    `$1${route.bodyHtml}\n    $2`
  );

  return html;
}

function prerenderStatic() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('Error: dist/index.html not found. Run vite build before prerender-static.js.');
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  console.log('Verified dist/index.html static fallback.');

  for (const route of ROUTES) {
    const outDir = path.dirname(route.outFile);
    fs.mkdirSync(outDir, { recursive: true });
    const rendered = renderRouteHtml(templateHtml, route);
    fs.writeFileSync(route.outFile, rendered, 'utf-8');
    console.log(`Prerendered static fallback: ${path.relative(process.cwd(), route.outFile)}`);
  }
}

prerenderStatic();
