import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';
import { EVENT_LOCATION, EVENT_VENUE } from '../data/dceData';
import { RegistrationStatus, RegistrationTrack } from '../types/registration';

interface QrPassCardProps {
  referenceId: string;
  fullName: string;
  track: RegistrationTrack;
  trackLabel: string;
  feeLabel: string;
  regimentNumber?: string;
  organization?: string;
  paymentStatus?: string;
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

// "Paid · Ref: 123" is what the database stores; show it without claiming it was verified.
const paymentLine = (paymentStatus?: string, feeLabel?: string) => {
  const ref = paymentStatus?.match(/^Paid · Ref: (.+)$/)?.[1];
  if (ref) return `${feeLabel}, payment ref ${ref}`;
  return paymentStatus || feeLabel || '';
};

/** Draws the whole pass to a PNG so the holder can show it without signing in. */
async function downloadPass(lines: {
  referenceId: string;
  fullName: string;
  event: string;
  organization: string;
  regiment: string;
  payment: string;
  qr: string;
}) {
  const load = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  // Canvas text does not trigger web font loading, so load each weight first
  await Promise.all(
    ["800 64px 'Barlow Condensed'", "700 44px 'Barlow Condensed'", '600 32px Barlow', '500 26px Barlow'].map((f) =>
      document.fonts.load(f).catch(() => [])
    )
  );
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 800, 1200);
  ctx.fillStyle = '#252525';
  ctx.fillRect(0, 0, 800, 220);
  ctx.fillStyle = '#cc332e';
  ctx.fillRect(0, 220, 800, 14);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = "800 58px 'Barlow Condensed', sans-serif";
  ctx.fillText('Defence Career Expo 2027', 400, 88);
  ctx.font = "500 28px Barlow, sans-serif";
  ctx.fillText('9 to 11 February 2027', 400, 138);
  ctx.fillText(`${EVENT_VENUE}, ${EVENT_LOCATION}`, 400, 180, 740);

  const text = (value: string, y: number, font: string, color = '#252525') => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(value, 400, y, 720);
  };
  text(lines.fullName, 325, "800 64px 'Barlow Condensed', sans-serif");
  text(lines.event, 380, "600 32px Barlow, sans-serif", '#cc332e');
  text(lines.organization, 428, "500 26px Barlow, sans-serif");
  if (lines.regiment) text(`Regiment No. ${lines.regiment}`, 468, "500 26px Barlow, sans-serif");
  ctx.drawImage(await load(lines.qr), 170, 500, 460, 460);
  text(lines.referenceId, 1010, "700 44px 'Barlow Condensed', sans-serif");
  text(lines.payment, 1060, "500 26px Barlow, sans-serif");
  ctx.fillStyle = '#cc332e';
  ctx.fillRect(0, 1100, 800, 100);
  text('Show this pass with your college or NCC ID', 1160, "600 30px Barlow, sans-serif", '#ffffff');

  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `${lines.referenceId}-DCE2027-pass.png`;
  a.click();
}

export const QrPassCard: React.FC<QrPassCardProps> = ({
  referenceId,
  fullName,
  track,
  trackLabel,
  feeLabel,
  regimentNumber,
  organization,
  paymentStatus,
  status = 'Pending',
  qrPayload,
  compact = false,
}) => {
  const [qr, setQr] = useState('');
  const payload =
    qrPayload || buildRegistrationQrPayload({ referenceId, track, fullName, regimentNumber, organization });
  const regiment = regimentNumber && !['N/A', 'NA', '-'].includes(regimentNumber) ? regimentNumber : '';
  const payment = paymentLine(paymentStatus, feeLabel);
  const event = trackLabel.split(' (')[0];

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(payload, {
      width: 460,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#252525', light: '#ffffff' },
    })
      .then((url) => active && setQr(url))
      .catch(() => active && setQr(''));
    return () => {
      active = false;
    };
  }, [payload]);

  return (
    <article className="pass-in mx-auto w-full max-w-xl overflow-hidden rounded-xl border border-ink/20 bg-white text-ink shadow-lg">
      <header className="flex items-center justify-between gap-3 bg-ink px-5 py-3 text-white">
        <span className="font-display text-xl font-bold">DCE 2027 entry pass</span>
        <span className="text-sm text-white/75">9 to 11 Feb</span>
      </header>
      <div className="h-1.5 bg-red" />

      <div className={`flex flex-col gap-5 p-5 ${compact ? '' : 'sm:flex-row-reverse sm:items-center'}`}>
        <div className="mx-auto shrink-0">
          {qr ? (
            <img src={qr} alt={`QR code for ${referenceId}`} className="h-44 w-44" />
          ) : (
            <div className="flex h-44 w-44 items-center justify-center text-sm text-ink/75">Making QR code…</div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-3xl">{fullName}</h3>
          <p className="mt-1 font-semibold text-red">{event}</p>
          {organization && <p className="break-words text-sm">{organization}</p>}
          {regiment && <p className="break-all text-sm">Regiment No. {regiment}</p>}
          {status !== 'Pending' && (
            <p className="mt-2 inline-block rounded bg-ink px-2 py-0.5 text-sm font-semibold text-white">{status}</p>
          )}
        </div>
      </div>

      <div className="tear" />
      <footer className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <p className="font-display text-2xl font-bold tracking-wide">{referenceId}</p>
          <p className="break-all text-sm text-ink/75">{payment}</p>
        </div>
        <button
          type="button"
          disabled={!qr}
          onClick={() =>
            downloadPass({ referenceId, fullName, event, organization: organization || '', regiment, payment, qr })
          }
          className="btn btn-sm border-ink bg-ink text-white hover:border-red hover:bg-red"
        >
          <Download className="h-4 w-4" /> Download pass
        </button>
      </footer>
    </article>
  );
};
