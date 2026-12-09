import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3001);
const ORGANIZER_KEY = process.env.DCE_ORGANIZER_KEY || 'DCE2027-NCC';
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'registrations.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readRegistrations() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRegistrations(items) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function isAuthorized(req) {
  const headerKey = req.headers['x-organizer-key'];
  return typeof headerKey === 'string' && headerKey === ORGANIZER_KEY;
}

function csvEscape(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildReferenceId(track, existingCount) {
  const prefixes = {
    triquest: 'TQ',
    warfare: 'WF',
    deftech: 'DT',
    visitor: 'VS',
    sponsor: 'SP',
  };
  const prefix = prefixes[track] || 'DC';
  const seq = String(existingCount + 101).padStart(4, '0');
  const rand = Math.floor(10 + Math.random() * 90);
  return `DCE27-${prefix}-${seq}${rand}`;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const pathname = url.pathname;

  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, service: 'dce2027-registration-api' });
  }

  // Verify organizer passcode
  if (req.method === 'POST' && pathname === '/api/organizer/login') {
    try {
      const body = await parseBody(req);
      if (body.passcode === ORGANIZER_KEY) {
        return sendJson(res, 200, { ok: true });
      }
      return sendJson(res, 401, { error: 'Invalid organizer passcode' });
    } catch {
      return sendJson(res, 400, { error: 'Invalid request body' });
    }
  }

  // Public registration submission
  if (req.method === 'POST' && pathname === '/api/registrations') {
    try {
      const body = await parseBody(req);
      const track = String(body.track || '').trim();
      const fullName = String(body.fullName || '').trim();
      const email = String(body.email || '').trim();
      const phone = String(body.phone || '').trim();
      const organization = String(body.organization || '').trim();

      if (!track || !fullName || !email || !phone || !organization) {
        return sendJson(res, 400, { error: 'Please complete all required registration fields.' });
      }

      const items = readRegistrations();
      const record = {
        id: crypto.randomUUID(),
        referenceId: buildReferenceId(track, items.length),
        track,
        fullName,
        email,
        phone,
        organization,
        deftechDomain: track === 'deftech' ? String(body.deftechDomain || '') : '',
        teamSize: track === 'deftech' ? String(body.teamSize || '4') : '',
        sponsorCategory: track === 'sponsor' ? String(body.sponsorCategory || '') : '',
        notes: String(body.notes || '').trim(),
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };

      items.unshift(record);
      writeRegistrations(items);
      return sendJson(res, 201, { registration: record });
    } catch (err) {
      return sendJson(res, 400, { error: err?.message || 'Unable to save registration' });
    }
  }

  // Organizer-only: list registrations
  if (req.method === 'GET' && pathname === '/api/registrations') {
    if (!isAuthorized(req)) {
      return sendJson(res, 401, { error: 'Organizer authorization required' });
    }
    const items = readRegistrations();
    return sendJson(res, 200, { registrations: items });
  }

  // Organizer-only: CSV export
  if (req.method === 'GET' && pathname === '/api/registrations/export') {
    if (!isAuthorized(req)) {
      return sendJson(res, 401, { error: 'Organizer authorization required' });
    }
    const items = readRegistrations();
    const headers = [
      'Reference ID',
      'Track',
      'Status',
      'Full Name / Lead',
      'Email',
      'Phone',
      'College / Unit / Company',
      'DEFTECH Domain',
      'Team Size',
      'Sponsor Category',
      'Notes',
      'Submitted At',
    ];
    const rows = items.map((item) =>
      [
        item.referenceId,
        item.track,
        item.status,
        item.fullName,
        item.email,
        item.phone,
        item.organization,
        item.deftechDomain,
        item.teamSize,
        item.sponsorCategory,
        item.notes,
        item.createdAt,
      ]
        .map(csvEscape)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\r\n');
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="dce2027-registrations.csv"',
    });
    return res.end(csv);
  }

  // Organizer-only: update status or notes
  if (req.method === 'PATCH' && pathname.startsWith('/api/registrations/')) {
    if (!isAuthorized(req)) {
      return sendJson(res, 401, { error: 'Organizer authorization required' });
    }
    const id = pathname.replace('/api/registrations/', '').trim();
    try {
      const body = await parseBody(req);
      const items = readRegistrations();
      const idx = items.findIndex((item) => item.id === id);
      if (idx === -1) {
        return sendJson(res, 404, { error: 'Registration not found' });
      }

      if (body.status) {
        items[idx].status = String(body.status);
      }
      if (typeof body.notes === 'string') {
        items[idx].notes = body.notes;
      }
      writeRegistrations(items);
      return sendJson(res, 200, { registration: items[idx] });
    } catch {
      return sendJson(res, 400, { error: 'Invalid update payload' });
    }
  }

  // Organizer-only: delete entry
  if (req.method === 'DELETE' && pathname.startsWith('/api/registrations/')) {
    if (!isAuthorized(req)) {
      return sendJson(res, 401, { error: 'Organizer authorization required' });
    }
    const id = pathname.replace('/api/registrations/', '').trim();
    const items = readRegistrations();
    const filtered = items.filter((item) => item.id !== id);
    if (filtered.length === items.length) {
      return sendJson(res, 404, { error: 'Registration not found' });
    }
    writeRegistrations(filtered);
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { error: 'Not found' });
});

ensureDataFile();
server.listen(PORT, '127.0.0.1', () => {
  console.log(`DCE 2027 Registration API listening on http://127.0.0.1:${PORT}`);
});
