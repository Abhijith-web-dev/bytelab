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
      badge="Free Tool Available"
      title="Lifetime Project & GitHub QR Generator"
      subtitle="Free student tool available right here — generate permanent QR codes for your GitHub repos"
    >
      <div className="space-y-4">
        <div className="p-4 rounded-[6px] bg-[#eeefe9] border border-[#bfc1b7] flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-[6px] bg-[#f7a501] text-[#23251d] flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[14px] font-bold text-[#23251d]">
                Free Tool • Valid for a Lifetime
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase bg-[#d9eddf] text-[#2c8c66] border border-[#2c8c66]/30 px-2 py-0.5 rounded-full font-semibold">
                <ShieldCheck className="w-3 h-3" />
                <span>$0 Forever</span>
              </span>
            </div>
            <p className="text-[13px] text-[#4d4f46] leading-relaxed">
              Encode your GitHub repository or project link directly into the QR matrix — zero redirect servers, zero sign-up needed, and never expires.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
          <div className="p-3 rounded-[6px] bg-white border border-[#bfc1b7] flex items-start gap-2.5">
            <GitBranch className="w-4 h-4 text-[#2c8c66] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#23251d]">GitHub Repo Ready</div>
              <p className="text-[12px] text-[#4d4f46]">Auto-detects your GitHub repo and creates scan-ready codes for lab records &amp; slides.</p>
            </div>
          </div>
          <div className="p-3 rounded-[6px] bg-white border border-[#bfc1b7] flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#b17816] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#23251d]">PNG Cards &amp; Vector SVG</div>
              <p className="text-[12px] text-[#4d4f46]">Download high-res PNG project cards with titles or print-ready SVG files.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-3 border-t border-[#dcdfd2]">
          <Button variant="secondary" size="md" onClick={handleClose}>
            Maybe Later
          </Button>
          <Button variant="primary" size="md" onClick={handleOpenGenerator}>
            <QrCode className="w-4 h-4" />
            <span>Open Free QR Tool</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Modal>
  );
}
