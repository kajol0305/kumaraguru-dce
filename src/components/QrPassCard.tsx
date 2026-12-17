import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { CreditCard, Download, ExternalLink, QrCode } from 'lucide-react';
import { PAYMENT_LINKS } from '../data/dceData';
import { RegistrationStatus, RegistrationTrack } from '../types/registration';

interface QrPassCardProps {
  referenceId: string;
  fullName: string;
  track: RegistrationTrack;
  trackLabel: string;
  feeLabel: string;
  regimentNumber?: string;
  organization?: string;
  status?: RegistrationStatus;
  qrPayload?: string;
  compact?: boolean;
}

export function buildRegistrationQrPayload(params: {
  referenceId: string;
  track: RegistrationTrack;
  fullName: string;
  regimentNumber?: string;
  organization?: string;
}): string {
  return [
    'DCE2027',
    params.referenceId,
    params.track,
    params.fullName.slice(0, 60),
    (params.regimentNumber || 'NA').slice(0, 30),
    (params.organization || '').slice(0, 80),
  ].join('|');
}

export const QrPassCard: React.FC<QrPassCardProps> = ({
  referenceId,
  fullName,
  track,
  trackLabel,
  feeLabel,
  regimentNumber,
  organization,
  status = 'Pending',
  qrPayload,
  compact = false,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const payload =
    qrPayload ||
    buildRegistrationQrPayload({
      referenceId,
      track,
      fullName,
      regimentNumber,
      organization,
    });

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(payload, {
      width: 320,
      margin: 2,
      color: {
        dark: '#252525',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [payload]);

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `${referenceId}-DCE2027-QR.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const paymentUrl = PAYMENT_LINKS[track];

  return (
    <div className="rounded-2xl bg-[#1b1b1b] text-[#ffffff] border-2 border-[#cc332e]/60 overflow-hidden shadow-xl">
      <div className="px-4 py-2.5 bg-[#cc332e] text-[#ffffff] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider">
          <QrCode className="w-3.5 h-3.5" />
          <span>Official Entry QR Pass</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-black/30 text-[10px] font-extrabold uppercase">
          {status}
        </span>
      </div>

      <div
        className={`p-4 sm:p-5 flex ${
          compact ? 'flex-col items-center text-center' : 'flex-col sm:flex-row items-center'
        } gap-4`}
      >
        <div className="shrink-0 p-2 rounded-2xl bg-[#ffffff] border border-white/20 shadow-lg">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`QR Pass ${referenceId}`}
              className={compact ? 'w-36 h-36' : 'w-32 h-32 sm:w-36 sm:h-36'}
            />
          ) : (
            <div className="w-32 h-32 flex items-center justify-center text-xs text-[#252525]/60">
              Generating QR...
            </div>
          )}
        </div>

        <div className={`flex-1 space-y-2 ${compact ? 'text-center' : 'text-center sm:text-left'}`}>
          <div className="text-[11px] font-mono font-extrabold tracking-widest text-[#cc332e]">
            {referenceId}
          </div>
          <div className="text-base font-black text-[#ffffff] leading-tight">
            {trackLabel}
          </div>
          <div className="text-xs text-white/80 space-y-0.5">
            <div>
              <strong className="text-[#ffffff]">{fullName}</strong>
              {organization ? ` · ${organization}` : ''}
            </div>
            {regimentNumber && regimentNumber !== 'N/A' && regimentNumber !== '-' && (
              <div className="font-mono text-[11px] text-white/75">
                Regiment No: <strong className="text-[#ffffff]">{regimentNumber}</strong>
              </div>
            )}
            <div className="text-[11px] text-white/70">
              Fee: <strong className="text-[#ffffff]">{feeLabel}</strong>
            </div>
          </div>

          <div
            className={`pt-2 flex flex-wrap gap-2 ${
              compact ? 'justify-center' : 'justify-center sm:justify-start'
            }`}
          >
            <button
              type="button"
              onClick={handleDownloadQr}
              disabled={!qrDataUrl}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#ffffff] text-[11px] font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#cc332e]" />
              <span>Save QR Pass</span>
            </button>

            {paymentUrl && (
              <a
                href={paymentUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-[11px] font-extrabold transition-colors"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Pay {feeLabel}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
