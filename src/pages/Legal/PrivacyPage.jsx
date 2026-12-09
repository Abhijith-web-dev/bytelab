import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Scale, Lock, Database, HardDrive, Globe, FileCheck } from 'lucide-react';
import { useSEO } from '../../hooks/useSEO.js';

export function PrivacyPage() {
  useSEO({
    title: 'Privacy Notice & DPDP Act 2023 Compliance',
    description:
      'ByteLab Privacy Notice aligned with India’s Digital Personal Data Protection (DPDP) Act, 2023. Details on local browser storage, Firebase sync, and third-party services.'
  });

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#17171c]">
      {/* Header Banner */}
      <section className="w-full bg-[#fafafa] border-b border-[#d9d9dd] py-12 sm:py-16 px-4 md:px-8">
        <div className="max-w-[960px] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17171c] text-white text-[12px] font-mono uppercase tracking-widest font-semibold shadow-2xs">
            <Scale className="w-3.5 h-3.5 text-[#ff7759]" />
            <span>DPDP ACT 2023 • PRIVACY NOTICE</span>
          </div>

          <div className="space-y-2">
            <h1 className="display-hero text-[32px] sm:text-[44px] text-[#17171c] font-semibold tracking-tight leading-[1.1]">
              Privacy Notice &amp; Data Protection
            </h1>
            <p className="text-[15px] sm:text-[16px] text-[#75758a] leading-relaxed">
              Effective Date: March 7, 2026 • Version 1.0 • Compliant with India DPDP Act, 2023
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Article */}
      <main className="max-w-[960px] mx-auto w-full px-4 md:px-8 py-12 space-y-12 leading-relaxed text-[15px] text-[#374151]">
        {/* Summary Callout Box */}
        <div className="p-5 rounded-[16px] bg-[#fafafa] border border-[#d9d9dd] space-y-2">
          <h3 className="text-[14px] font-semibold text-[#17171c] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Privacy-First Architecture Summary</span>
          </h3>
          <p className="text-[13.5px] text-[#525252] leading-relaxed">
            ByteLab is designed around data minimization. Your Python code executes <b>100% locally in your browser via Pyodide WebAssembly</b> and is never uploaded to a remote code-execution server. You can use ByteLab in Guest Mode without creating an account, or opt in to cloud synchronization via Google Firebase.
          </p>
        </div>

        {/* Section 1: DPDP Act 2023 Scope & Roles */}
        <section className="space-y-3">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#17171c] tracking-tight flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-[#ff7759]" />
            <span>1. Scope &amp; India DPDP Act, 2023 Compliance</span>
          </h2>
          <p>
            This Privacy Notice is issued in accordance with the <b>Digital Personal Data Protection Act, 2023 (DPDP Act)</b> of India. It explains how ByteLab Core (<b>Data Fiduciary</b>) collects, processes, stores, and protects personal data of learners and educators (<b>Data Principals</b>).
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>
              <b>Purpose Limitation:</b> Personal data is processed strictly to provide user authentication, synchronize learning progress, and display opt-in leaderboard standings.
            </li>
            <li>
              <b>Consent &amp; Guest Access:</b> Cloud account creation is optional. By signing in via Firebase Authentication, you provide clear, affirmative consent for account and progress synchronization.
            </li>
            <li>
              <b>No Sale or Behavioral Advertising:</b> ByteLab does not sell, rent, or monetize personal data or serve third-party behavioral advertising trackers.
            </li>
          </ul>
        </section>

        {/* Section 2: What Stays in Browser Storage */}
        <section className="space-y-3">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#17171c] tracking-tight flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-[#1863dc]" />
            <span>2. Data Stored Locally in Your Browser (localStorage &amp; IndexedDB)</span>
          </h2>
          <p>
            To keep ByteLab fast, offline-capable, and private, the following data remains exclusively on your device and is not transmitted to ByteLab servers:
          </p>
          <div className="p-4 rounded-[12px] bg-blue-50/60 border border-blue-200 text-blue-950 text-[13.5px] space-y-2">
            <p>
              <b>localStorage:</b> Stores guest-mode lesson completion, practice scratchpad code drafts, UI preferences, and local session state.
            </p>
            <p>
              <b>IndexedDB &amp; Browser Cache:</b> Caches Pyodide WebAssembly runtime binaries, Python standard library packages, and static curriculum assets for sub-2s repeat loads.
            </p>
            <p>
              <b>On-Device Execution &amp; AI:</b> Python code execution and optional Chrome Gemini Nano Socratic hints run locally inside your browser without sending source code to external AI or execution APIs.
            </p>
          </div>
        </section>

        {/* Section 3: What Syncs to Firebase */}
        <section className="space-y-3">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#17171c] tracking-tight flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-600" />
            <span>3. Data Synced to Firebase Auth &amp; Cloud Firestore</span>
          </h2>
          <p>
            When you choose to sign in or register an account, ByteLab synchronizes only the minimum records required for cross-device continuity:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>
              <b>Firebase Authentication:</b> Stores your unique user identifier (UID), email address, display name, and authentication provider metadata.
            </li>
            <li>
              <b>Cloud Firestore:</b> Stores your completed chapters, unit diagnostic test scores, Course Outcome (CO1–CO5) progress, XP points, streak counts, and public leaderboard display name.
            </li>
          </ul>
        </section>

        {/* Section 4: Third-Party Services */}
        <section className="space-y-3">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#17171c] tracking-tight flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#ff7759]" />
            <span>4. Third-Party Infrastructure &amp; Services</span>
          </h2>
          <p>
            ByteLab relies on the following third-party service providers to deliver static assets, WebAssembly runtimes, typography, and optional cloud sync. Each provider may receive standard HTTP request metadata (such as IP address and User-Agent) required to serve content:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-[12px] bg-[#fafafa] border border-[#d9d9dd] space-y-1">
              <div className="font-semibold text-[#17171c]">Cloudflare Workers</div>
              <p className="text-[13px] text-[#525252]">
                Edge static asset hosting, TLS termination, and HTTP security header enforcement.
              </p>
            </div>
            <div className="p-4 rounded-[12px] bg-[#fafafa] border border-[#d9d9dd] space-y-1">
              <div className="font-semibold text-[#17171c]">Google Firebase (Auth &amp; Firestore)</div>
              <p className="text-[13px] text-[#525252]">
                Optional user authentication and cloud progress synchronization for signed-in learners.
              </p>
            </div>
            <div className="p-4 rounded-[12px] bg-[#fafafa] border border-[#d9d9dd] space-y-1">
              <div className="font-semibold text-[#17171c]">jsDelivr CDN (Pyodide WASM)</div>
              <p className="text-[13px] text-[#525252]">
                Delivers the open-source Pyodide 3.11 WebAssembly Python runtime from <code className="font-mono text-[12px] bg-[#eeece7] px-1 rounded">cdn.jsdelivr.net</code>.
              </p>
            </div>
            <div className="p-4 rounded-[12px] bg-[#fafafa] border border-[#d9d9dd] space-y-1">
              <div className="font-semibold text-[#17171c]">Google Fonts</div>
              <p className="text-[13px] text-[#525252]">
                Serves Inter and JetBrains Mono font stylesheets and font files from Google’s font CDN.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Rights of Data Principals under DPDP Act 2023 */}
        <section className="space-y-3">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#17171c] tracking-tight flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#17171c]" />
            <span>5. Your Rights Under the DPDP Act, 2023</span>
          </h2>
          <p>As a Data Principal, you have the following rights regarding your personal data:</p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>
              <b>Right to Access Information:</b> View your synchronized profile, XP, and progress records at any time from your Profile and Progress dashboards.
            </li>
            <li>
              <b>Right to Correction &amp; Erasure:</b> Update your display details or request permanent deletion of your Firebase Auth account and Firestore progress records. You may also clear <code className="font-mono bg-[#eeece7] px-1 rounded">localStorage</code> and <code className="font-mono bg-[#eeece7] px-1 rounded">IndexedDB</code> directly in your browser settings.
            </li>
            <li>
              <b>Right to Withdraw Consent:</b> You may sign out and discontinue cloud sync at any time without losing access to ByteLab’s local Guest Mode.
            </li>
            <li>
              <b>Right of Grievance Redressal:</b> Contact the platform maintainer below for any privacy concern, data access request, or deletion inquiry.
            </li>
          </ul>
        </section>

        {/* Section 6: Contact & Grievance Redressal */}
        <section className="space-y-3 pt-4 border-t border-[#e5e5e5]">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#17171c] tracking-tight">
            6. Contact &amp; Grievance Redressal
          </h2>
          <p>
            To exercise your rights under the DPDP Act, 2023, request account erasure, or raise a privacy inquiry, please contact the Data Fiduciary / Lead Maintainer:
          </p>
          <div className="p-4 rounded-[12px] bg-[#fafafa] border border-[#d9d9dd] space-y-1 text-[13.5px]">
            <div className="font-semibold text-[#17171c]">ByteLab Systems Architecture &amp; Core Engineering</div>
            <div>Data Fiduciary &amp; Lead Engineer: Abhijith S</div>
            <div>
              Portfolio &amp; Contact:{' '}
              <a
                href="https://abhijith-dev-io.web.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff7759] hover:underline font-medium"
              >
                abhijith-dev-io.web.app
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Navigation Strip */}
      <footer className="w-full bg-[#fafafa] py-10 px-4 md:px-8 border-t border-[#d9d9dd] mt-auto">
        <div className="max-w-[960px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#75758a]">
          <div className="flex items-center gap-4">
            <Link to="/terms" className="hover:text-[#17171c] transition-colors">Terms</Link>
            <span>•</span>
            <Link to="/docs" className="hover:text-[#17171c] transition-colors">Documentation</Link>
            <span>•</span>
            <Link to="/updates" className="hover:text-[#17171c] transition-colors">Changelog</Link>
            <span>•</span>
            <Link to="/courses/python-programming" className="hover:text-[#17171c] transition-colors">Syllabus</Link>
          </div>
          <div>© {new Date().getFullYear()} ByteLab Core. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
