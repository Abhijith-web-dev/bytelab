import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Terminal,
  Cpu,
  Sparkles,
  BookOpen,
  FileText,
  ExternalLink,
  Award,
  ShieldCheck,
  Zap,
  QrCode
} from 'lucide-react';
import { ByteLabMascot } from '../ui/ByteLabMascot.jsx';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <footer role="contentinfo" aria-label="ByteLab Platform Footer" className="w-full bg-[#eeefe9] text-[#4d4f46] border-t border-[#bfc1b7] select-none text-[13px]">
      {/* Upper Band: Newsletter & Developer Dispatch */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 pt-14 pb-10 border-b border-[#bfc1b7]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#dceaf6] border border-[#2c84e0]/30 text-[#1d4ed8] text-[11px] font-mono tracking-widest uppercase font-semibold">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>SYSTEMS & COMPUTING RESEARCH</span>
            </div>
            <h2 className="text-[24px] sm:text-[30px] font-bold text-[#23251d] tracking-tight leading-tight max-w-xl">
              Engineering moves fast. Master fundamental principles that never expire.
            </h2>
            <p className="text-[13.5px] text-[#4d4f46] max-w-lg leading-relaxed">
              Curated lecture notes, algorithm visualizations, and zero-backend client WebAssembly insights designed for engineers and students.
            </p>
          </div>

          <div className="lg:col-span-5 w-full">
            {subscribed ? (
              <div className="p-4 rounded-[6px] bg-[#d9eddf] border border-[#2c8c66]/40 text-[#23251d] flex items-center gap-2.5 animate-in fade-in duration-150">
                <Check className="w-4 h-4 text-[#2c8c66] shrink-0" />
                <span className="text-[13.5px]">You're on the list! Welcome to the ByteLab engineering community.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="flex items-center rounded-full bg-white border border-[#bfc1b7] p-1.5 focus-within:border-[#23251d] transition-all">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your university or developer email..."
                    required
                    aria-label="Email address for engineering newsletter"
                    className="flex-1 bg-transparent px-4 py-1.5 text-[13px] text-[#23251d] placeholder-[#6c6e63] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-[#f7a501] active:bg-[#dd9001] text-[#23251d] font-bold text-[13px] flex items-center gap-1.5 transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c84e0]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11.5px] text-[#6c6e63] px-3">
                  Zero spam. Technical engineering dispatches only. Free for learners worldwide.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Directory Links (5 Columns) */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand & Architect Bio */}
          <div className="col-span-2 lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-[#23251d] font-bold text-[18px] group">
              <ByteLabMascot pose="reading" size={40} />
              <span className="font-display font-bold">ByteLab Core</span>
            </Link>
            <p className="text-[13px] text-[#4d4f46] max-w-sm leading-relaxed">
              Autonomous computer science laboratory & interactive curriculum engine. Zero-backend client architecture with isolated browser WebAssembly sandboxes and cloud synchronization.
            </p>

            {/* Author Profile Card */}
            <div className="pt-1">
              <div className="p-3.5 rounded-[6px] bg-white border border-[#bfc1b7] max-w-sm space-y-1.5">
                <div className="text-[11px] font-mono text-[#6c6e63] uppercase tracking-wider font-semibold">
                  Founder & Lead Architect
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#23251d] text-[14px]">Abhijith S</span>
                  <a
                    href="https://abhijith-dev-io.web.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#1078a3] hover:underline"
                    aria-label="View Abhijith S Portfolio (opens in new tab)"
                  >
                    <span>Portfolio</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-[11.5px] text-[#4d4f46] leading-snug">
                  Software engineer & system designer building low-latency WebAssembly developer tooling.
                </p>
              </div>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-[#e5e7e0] text-[#23251d] border border-[#bfc1b7]">Python 3.11</span>
              <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-[#e5e7e0] text-[#23251d] border border-[#bfc1b7]">Pyodide WASM</span>
              <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-[#e5e7e0] text-[#23251d] border border-[#bfc1b7]">NumPy & Pandas</span>
              <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-[#e5e7e0] text-[#23251d] border border-[#bfc1b7]">TypeScript 5</span>
              <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-[#e5e7e0] text-[#23251d] border border-[#bfc1b7]">Tailwind v4</span>
            </div>
          </div>

          {/* Col 2: 46-Day Python Curriculum */}
          <div className="space-y-3">
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-[#23251d] font-bold flex items-center gap-1.5">
              <span>Python 46-Day</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#2c8c66]" />
            </h3>
            <ul className="space-y-2 text-[#4d4f46]">
              <li>
                <Link to="/courses/python-programming" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5 font-medium text-[#23251d]">
                  <span>Course Syllabus Overview</span>
                </Link>
              </li>
              <li>
                <Link to="/courses/python-programming/unit/unit-01" className="hover:text-[#23251d] transition-colors">
                  Unit I: Problem Solving (Days 1–12)
                </Link>
              </li>
              <li>
                <Link to="/courses/python-programming/unit/unit-02" className="hover:text-[#23251d] transition-colors">
                  Unit II: Flow & Loops (Days 13–20)
                </Link>
              </li>
              <li>
                <Link to="/courses/python-programming/unit/unit-03" className="hover:text-[#23251d] transition-colors">
                  Unit III: Functions & Strings (Days 21–26)
                </Link>
              </li>
              <li>
                <Link to="/courses/python-programming/unit/unit-04" className="hover:text-[#23251d] transition-colors">
                  Unit IV: Data Structures (Days 27–36)
                </Link>
              </li>
              <li>
                <Link to="/courses/python-programming/unit/unit-05" className="hover:text-[#23251d] transition-colors">
                  Unit V: Files & Modules (Days 37–46)
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:underline transition-colors text-[12px] text-[#1078a3] font-medium pt-1 block">
                  Browse All Tracks →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Developer Journal & Research */}
          <div className="space-y-3">
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-[#23251d] font-bold flex items-center gap-1.5">
              <span>Developer Blog</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#f7a501]" />
            </h3>
            <ul className="space-y-2 text-[#4d4f46]">
              <li>
                <Link to="/blog" className="text-[#23251d] hover:underline flex items-center gap-1.5 font-medium">
                  <FileText className="w-3.5 h-3.5 text-[#f7a501]" />
                  <span>All Technical Posts</span>
                </Link>
              </li>
              <li>
                <Link to="/blog/zero-backend-wasm-python" className="hover:text-[#23251d] transition-colors leading-snug block">
                  Zero-Backend Pyodide WASM
                </Link>
              </li>
              <li>
                <Link to="/blog/optimizing-web-vitals-sub-2s" className="hover:text-[#23251d] transition-colors leading-snug block">
                  Sub-2s Web Vitals Architecture
                </Link>
              </li>
              <li>
                <Link to="/blog/memory-tracer-python-stack" className="hover:text-[#23251d] transition-colors leading-snug block">
                  CPython Memory Model
                </Link>
              </li>
              <li>
                <Link to="/blog/curriculum-design-first-principles" className="hover:text-[#23251d] transition-colors leading-snug block">
                  46-Day Systems Design
                </Link>
              </li>
              <li>
                <Link to="/updates" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5 text-[#23251d] font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#f7a501]" />
                  <span>Platform Updates (v1.4)</span>
                </Link>
              </li>
              <li>
                <Link to="/docs" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#2c84e0]" />
                  <span>User Docs & How-To Guide</span>
                </Link>
              </li>
              <li>
                <Link to="/qr-generator" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5 text-[#2c8c66] font-medium">
                  <QrCode className="w-3.5 h-3.5 text-[#2c8c66]" />
                  <span>Project QR Generator (Lifetime)</span>
                </Link>
              </li>
              <li>
                <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-[#23251d] transition-colors text-[12px] font-mono text-[#6c6e63] flex items-center gap-1">
                  <span>/llms.txt</span>
                  <ExternalLink className="w-3 h-3 text-[#6c6e63]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Interactive Lab & Practice */}
          <div className="space-y-3">
            <h3 className="text-[12px] font-mono uppercase tracking-wider text-[#23251d] font-bold">
              Interactive Lab
            </h3>
            <ul className="space-y-2 text-[#4d4f46]">
              <li>
                <Link to="/practice" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#2c84e0]" />
                  <span>Python 3.11 Sandbox</span>
                </Link>
              </li>
              <li>
                <Link to="/tests" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#2c8c66]" />
                  <span>Unit Diagnostic Tests</span>
                </Link>
              </li>
              <li>
                <Link to="/progress" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#7c44a6]" />
                  <span>CO1–CO5 Analytics</span>
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#f7a501]" />
                  <span>Global Leaderboard</span>
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#23251d] transition-colors">
                  Student Sign In
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#6c6e63]" />
                  <span>Terms & Conditions</span>
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#23251d] transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#6c6e63]" />
                  <span>Privacy Notice</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal, Architecture & System Status Row */}
        <div className="pt-8 mt-10 border-t border-[#bfc1b7] flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-[#6c6e63]">
          <div>
            © {new Date().getFullYear()} ByteLab Core. Multi-language computer science & systems platform by{' '}
            <a
              href="https://abhijith-dev-io.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#23251d] hover:underline font-medium"
            >
              Abhijith S
            </a>
            . Aligned with University Curriculum (19AI301 / CS3301).
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <Link to="/docs" className="hover:text-[#23251d] transition-colors">Documentation</Link>
            <Link to="/updates" className="hover:text-[#23251d] transition-colors">Updates</Link>
            <Link to="/terms" className="hover:text-[#23251d] transition-colors">Terms</Link>
            <Link to="/privacy" className="hover:text-[#23251d] transition-colors">Privacy Notice</Link>
            <Link to="/blog" className="hover:text-[#23251d] transition-colors">Blog</Link>
            <Link to="/courses/python-programming" className="hover:text-[#23251d] transition-colors">Syllabus</Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-[#23251d] transition-colors font-mono">
              sitemap.xml
            </a>
            <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="hover:text-[#23251d] transition-colors font-mono">
              robots.txt
            </a>
            <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-[#23251d] transition-colors font-mono">
              llms.txt
            </a>
            <span className="text-[#bfc1b7] hidden sm:inline">|</span>
            <span className="text-[#2c8c66] font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2c8c66] animate-pulse" />
              <span>WASM Worker Active</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
