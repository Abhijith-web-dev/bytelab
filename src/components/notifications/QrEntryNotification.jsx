import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { QrCode, ArrowRight, ShieldCheck, Sparkles, GitBranch } from 'lucide-react';
import { Modal } from '../ui/Modal.jsx';
import { Button } from '../ui/Button.jsx';
import { useUIStore } from '../../stores/uiStore.js';

const ENTRY_NOTIFIED_KEY = 'bytelab_qr_entry_notified';

export function QrEntryNotification() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isFocusMode } = useUIStore();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Do not interrupt active tests, focus mode, or users already on the QR Generator page
    if (
      isFocusMode ||
      location.pathname.startsWith('/tests') ||
      location.pathname.startsWith('/qr-generator')
    ) {
      return;
    }

    try {
      if (sessionStorage.getItem(ENTRY_NOTIFIED_KEY) === 'true') {
        return;
      }
      sessionStorage.setItem(ENTRY_NOTIFIED_KEY, 'true');
    } catch {
      return;
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [isFocusMode, location.pathname]);

  const handleClose = () => setIsOpen(false);

  const handleOpenGenerator = () => {
    setIsOpen(false);
    navigate('/qr-generator');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="md"
      badge="New Upgrade"
      title="Lifetime Project & GitHub QR Generator"
      subtitle="Share your GitHub repositories and student projects with permanent QR codes"
    >
      <div className="space-y-5">
        <div className="p-4 rounded-[14px] bg-[#17171c] text-white border border-[#2e2e38] flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-[10px] bg-[#ff7759]/15 border border-[#ff7759]/30 text-[#ff7759] flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[14px] font-semibold text-white">
                Valid for a Lifetime — Zero Expiration
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" />
                <span>$0 Forever</span>
              </span>
            </div>
            <p className="text-[13px] text-[#d4d4d8] leading-relaxed">
              Every QR code encodes your direct GitHub repository or project URL directly into the QR matrix—with no redirect servers or expiring links.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
          <div className="p-3 rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] flex items-start gap-2.5">
            <GitBranch className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#17171c]">GitHub Repo Ready</div>
              <p className="text-[12px] text-[#525252]">Auto-detects your GitHub repo and creates scan-ready codes for reports &amp; slides.</p>
            </div>
          </div>
          <div className="p-3 rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#ff7759] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#17171c]">PNG Cards &amp; Vector SVG</div>
              <p className="text-[12px] text-[#525252]">Download high-res PNG project cards with titles or print-ready SVG files.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-2 border-t border-[#e5e5e5]">
          <Button variant="secondary" size="md" onClick={handleClose}>
            Maybe Later
          </Button>
          <Button variant="primary" size="md" onClick={handleOpenGenerator}>
            <QrCode className="w-4 h-4" />
            <span>Open QR Generator</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Modal>
  );
}
