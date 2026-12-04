import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');
const UPLOADS_DIR = path.join(__dirname, 'uploads');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

function readJSON(file) {
  const p = path.join(DATA_DIR, file);
  if (!fs.existsSync(p)) return [];
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function writeJSON(file, data) {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2), 'utf8');
}

function readSettings() {
  const p = path.join(DATA_DIR, 'settings.json');
  if (!fs.existsSync(p)) {
    const defaults = {
      statuses: ['new','sent-info','viewed','considering','closed','lost'],
      sources: ['video','referral','platform','walk-in'],
      areas: ['KLCC','Bangsar','Mont Kiara','Bukit Jalil','Cheras','Petaling Jaya','Subang Jaya','Puchong','Kepong','Setapak'],
      purposes: ['own-stay','investment'],
      propertyTypes: ['new-launch','subsale'],
      contentTypes: ['property','knowledge','news'],
      contentStatuses: ['idea','scripting','filming','editing','published'],
      persons: ['Nic']
    };
    writeJSON('settings.json', defaults);
    return defaults;
  }
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

function parseBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks);
        const ct = req.headers['content-type'] || '';
        if (ct.includes('application/json')) {
          resolve(JSON.parse(raw.toString()));
        } else if (ct.includes('multipart/form-data')) {
          const boundary = ct.split('boundary=')[1];
          const parts = parseMultipart(raw, boundary);
          resolve(parts);
        } else {
          resolve(raw);
        }
      } catch (e) { reject(e); }
    });
  });
}

function parseMultipart(buf, boundary) {
  const parts = [];
  const boundaryBuf = Buffer.from('--' + boundary);
  let start = buf.indexOf(boundaryBuf) + boundaryBuf.length;
  while (true) {
    const nextBound = buf.indexOf(boundaryBuf, start);
    if (nextBound === -1) break;
    const part = buf.slice(start, nextBound);
    const headerEnd = part.indexOf('\r\n\r\n');
    if (headerEnd === -1) { start = nextBound + boundaryBuf.length; continue; }
    const headerStr = part.slice(0, headerEnd).toString();
    const body = part.slice(headerEnd + 4, part.length - 2);
    const nameMatch = headerStr.match(/name="([^"]+)"/);
    const filenameMatch = headerStr.match(/filename="([^"]+)"/);
    parts.push({
      name: nameMatch ? nameMatch[1] : '',
      filename: filenameMatch ? filenameMatch[1] : null,
      data: body
    });
    start = nextBound + boundaryBuf.length;
  }
  return parts;
}

function sendJSON(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function sendError(res, msg, status = 400) {
  sendJSON(res, { error: msg }, status);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4'
};

function serveStatic(res, filePath) {
  if (!fs.existsSync(filePath)) { res.writeHead(404); res.end('Not Found'); return; }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}

const sessions = new Set();

function readUsers() {
  const p = path.join(DATA_DIR, 'users.json');
  if (!fs.existsSync(p)) {
    const defaults = [{ username: 'demo', password: 'demo123', createdAt: new Date().toISOString() }];
    writeJSON('users.json', defaults);
    return defaults;
  }
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

// On startup: if APP_USERNAME and APP_PASSWORD env vars are set,
// ensure that account exists (replace the demo account)
if (process.env.APP_USERNAME && process.env.APP_PASSWORD) {
  const users = readUsers();
  const envUser = process.env.APP_USERNAME;
  const envPass = process.env.APP_PASSWORD;
  const existing = users.find(u => u.username === envUser);
  if (!existing) {
    const demoIdx = users.findIndex(u => u.username === 'demo');
    if (demoIdx !== -1) {
      users[demoIdx].username = envUser;
      users[demoIdx].password = envPass;
    } else {
      users.push({ username: envUser, password: envPass, createdAt: new Date().toISOString() });
    }
    writeJSON('users.json', users);
    console.log(`Account set from env: ${envUser}`);
  } else {
    existing.password = envPass;
    writeJSON('users.json', users);
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const method = req.method;

  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (method === 'OPTIONS') { res.writeHead(200); res.end(); return; }

  try {
    // Auth - Login
    if (pathname === '/api/login' && method === 'POST') {
      const body = await parseBody(req);
      const users = readUsers();
      const user = users.find(u => u.username === body.username && u.password === body.password);
      if (user) {
        const token = genId();
        sessions.add(token);
        return sendJSON(res, { token, username: user.username });
      }
      return sendError(res, 'Invalid credentials', 401);
    }

    // Auth - Change credentials
    if (pathname === '/api/change-credentials' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.currentPassword || !body.newUsername || !body.newPassword) return sendError(res, 'All fields required');
      if (body.newUsername.length < 3) return sendError(res, 'Username must be at least 3 characters');
      if (body.newPassword.length < 4) return sendError(res, 'Password must be at least 4 characters');
      const users = readUsers();
      const idx = users.findIndex(u => u.username === body.currentUsername && u.password === body.currentPassword);
      if (idx === -1) return sendError(res, 'Current password is wrong', 401);
      if (body.newUsername !== body.currentUsername && users.find(u => u.username === body.newUsername)) return sendError(res, 'Username already exists', 409);
      users[idx].username = body.newUsername;
      users[idx].password = body.newPassword;
      writeJSON('users.json', users);
      return sendJSON(res, { ok: true, username: body.newUsername });
    }

    // Auth - Register
    if (pathname === '/api/register' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.username || !body.password) return sendError(res, 'Username and password required');
      if (body.username.length < 3) return sendError(res, 'Username must be at least 3 characters');
      if (body.password.length < 4) return sendError(res, 'Password must be at least 4 characters');
      const users = readUsers();
      if (users.find(u => u.username === body.username)) return sendError(res, 'Username already exists', 409);
      const newUser = { username: body.username, password: body.password, createdAt: new Date().toISOString() };
      users.push(newUser);
      writeJSON('users.json', users);
      const token = genId();
      sessions.add(token);
      return sendJSON(res, { token, username: newUser.username }, 201);
    }

    // Properties
    if (pathname === '/api/properties' && method === 'GET') {
      return sendJSON(res, readJSON('properties.json'));
    }
    if (pathname === '/api/properties' && method === 'POST') {
      const body = await parseBody(req);
      const items = readJSON('properties.json');
      const item = { id: genId(), ...body, createdAt: new Date().toISOString() };
      items.push(item);
      writeJSON('properties.json', items);
      return sendJSON(res, item, 201);
    }
    if (pathname.startsWith('/api/properties/') && method === 'PUT') {
      const id = pathname.split('/')[3];
      const body = await parseBody(req);
      const items = readJSON('properties.json');
      const idx = items.findIndex(i => i.id === id);
      if (idx === -1) return sendError(res, 'Not found', 404);
      items[idx] = { ...items[idx], ...body };
      writeJSON('properties.json', items);
      return sendJSON(res, items[idx]);
    }
    if (pathname.startsWith('/api/properties/') && method === 'DELETE') {
      const id = pathname.split('/')[3];
      let items = readJSON('properties.json');
      items = items.filter(i => i.id !== id);
      writeJSON('properties.json', items);
      return sendJSON(res, { ok: true });
    }

    // Clients
    if (pathname === '/api/clients' && method === 'GET') {
      return sendJSON(res, readJSON('clients.json'));
    }
    if (pathname === '/api/clients' && method === 'POST') {
      const body = await parseBody(req);
      const items = readJSON('clients.json');
      const item = { id: genId(), ...body, createdAt: new Date().toISOString() };
      items.push(item);
      writeJSON('clients.json', items);
      // auto follow-up record
      const followups = readJSON('followups.json');
      followups.push({ id: genId(), clientId: item.id, date: new Date().toISOString().slice(0,10), action: 'New client added / 新增客户', nextFollowUp: '', createdAt: new Date().toISOString() });
      writeJSON('followups.json', followups);
      return sendJSON(res, item, 201);
    }
    if (pathname.startsWith('/api/clients/') && !pathname.includes('followups') && method === 'PUT') {
      const id = pathname.split('/')[3];
      const body = await parseBody(req);
      const items = readJSON('clients.json');
      const idx = items.findIndex(i => i.id === id);
      if (idx === -1) return sendError(res, 'Not found', 404);
      const oldStatus = items[idx].status;
      items[idx] = { ...items[idx], ...body };
      writeJSON('clients.json', items);
      if (body.status && body.status !== oldStatus) {
        const followups = readJSON('followups.json');
        followups.push({ id: genId(), clientId: id, date: new Date().toISOString().slice(0,10), action: `Status changed to ${body.status} / 进度改为${body.status}`, nextFollowUp: '', createdAt: new Date().toISOString(), auto: true });
        writeJSON('followups.json', followups);
      }
      return sendJSON(res, items[idx]);
    }
    if (pathname.startsWith('/api/clients/') && method === 'DELETE') {
      const id = pathname.split('/')[3];
      let items = readJSON('clients.json');
      items = items.filter(i => i.id !== id);
      writeJSON('clients.json', items);
      let followups = readJSON('followups.json');
      followups = followups.filter(f => f.clientId !== id);
      writeJSON('followups.json', followups);
      return sendJSON(res, { ok: true });
    }

    // Follow-ups
    if (pathname.match(/^\/api\/followups\/[^/]+$/) && method === 'GET') {
      const clientId = pathname.split('/')[3];
      const followups = readJSON('followups.json').filter(f => f.clientId === clientId);
      followups.sort((a, b) => b.date.localeCompare(a.date));
      return sendJSON(res, followups);
    }
    if (pathname === '/api/followups' && method === 'POST') {
      const body = await parseBody(req);
      const followups = readJSON('followups.json');
      const item = { id: genId(), ...body, createdAt: new Date().toISOString() };
      followups.push(item);
      writeJSON('followups.json', followups);
      return sendJSON(res, item, 201);
    }

    // Matching (units-based)
    if (pathname.match(/^\/api\/match\/[^/]+$/) && method === 'GET') {
      const clientId = pathname.split('/')[3];
      const clients = readJSON('clients.json');
      const client = clients.find(c => c.id === clientId);
      if (!client) return sendError(res, 'Client not found', 404);
      const projects = readJSON('properties.json').filter(p => p.status === 'available');
      const matched = [];
      for (const proj of projects) {
        for (const unit of (proj.units || [])) {
          if (unit.status === 'sold') continue;
          let score = 0;
          if (client.budgetMin && client.budgetMax) {
            if (unit.price >= client.budgetMin && unit.price <= client.budgetMax) score += 3;
            else if (unit.price >= client.budgetMin * 0.8 && unit.price <= client.budgetMax * 1.2) score += 1;
            else continue;
          }
          if (client.preferredArea && proj.area) {
            if (proj.area.toLowerCase() === client.preferredArea.toLowerCase()) score += 2;
          }
          if (client.preferredRooms && unit.rooms) {
            if (unit.rooms >= client.preferredRooms) score += 1;
          }
          matched.push({ projectId: proj.id, projectName: proj.name, area: proj.area, developer: proj.developer, highlights: proj.highlights, unit, _matchScore: score });
        }
      }
      matched.sort((a, b) => (b._matchScore || 0) - (a._matchScore || 0));
      return sendJSON(res, { client, matches: matched });
    }

    // Content
    if (pathname === '/api/content' && method === 'GET') {
      return sendJSON(res, readJSON('content.json'));
    }
    if (pathname === '/api/content' && method === 'POST') {
      const body = await parseBody(req);
      const items = readJSON('content.json');
      const item = { id: genId(), ...body, createdAt: new Date().toISOString() };
      items.push(item);
      writeJSON('content.json', items);
      return sendJSON(res, item, 201);
    }
    if (pathname.startsWith('/api/content/') && method === 'PUT') {
      const id = pathname.split('/')[3];
      const body = await parseBody(req);
      const items = readJSON('content.json');
      const idx = items.findIndex(i => i.id === id);
      if (idx === -1) return sendError(res, 'Not found', 404);
      items[idx] = { ...items[idx], ...body };
      writeJSON('content.json', items);
      return sendJSON(res, items[idx]);
    }
    if (pathname.startsWith('/api/content/') && method === 'DELETE') {
      const id = pathname.split('/')[3];
      let items = readJSON('content.json');
      items = items.filter(i => i.id !== id);
      writeJSON('content.json', items);
      return sendJSON(res, { ok: true });
    }

    // Todos
    if (pathname === '/api/todos' && method === 'GET') {
      return sendJSON(res, readJSON('todos.json'));
    }
    if (pathname === '/api/todos' && method === 'POST') {
      const body = await parseBody(req);
      const items = readJSON('todos.json');
      const item = { id: genId(), text: body.text || '', done: false, createdAt: new Date().toISOString() };
      items.push(item);
      writeJSON('todos.json', items);
      return sendJSON(res, item, 201);
    }
    if (pathname.startsWith('/api/todos/') && method === 'PUT') {
      const id = pathname.split('/')[3];
      const body = await parseBody(req);
      const items = readJSON('todos.json');
      const idx = items.findIndex(i => i.id === id);
      if (idx === -1) return sendError(res, 'Not found', 404);
      items[idx] = { ...items[idx], ...body };
      writeJSON('todos.json', items);
      return sendJSON(res, items[idx]);
    }
    if (pathname.startsWith('/api/todos/') && method === 'DELETE') {
      const id = pathname.split('/')[3];
      let items = readJSON('todos.json');
      items = items.filter(i => i.id !== id);
      writeJSON('todos.json', items);
      return sendJSON(res, { ok: true });
    }

    // Calendar events
    if (pathname === '/api/calendar' && method === 'GET') {
      return sendJSON(res, readJSON('calendar.json'));
    }
    if (pathname === '/api/calendar' && method === 'POST') {
      const body = await parseBody(req);
      const items = readJSON('calendar.json');
      const item = { id: genId(), date: body.date, text: body.text || '', createdAt: new Date().toISOString() };
      items.push(item);
      writeJSON('calendar.json', items);
      return sendJSON(res, item, 201);
    }
    if (pathname.startsWith('/api/calendar/') && method === 'PUT') {
      const id = pathname.split('/')[3];
      const body = await parseBody(req);
      const items = readJSON('calendar.json');
      const idx = items.findIndex(i => i.id === id);
      if (idx === -1) return sendError(res, 'Not found', 404);
      items[idx] = { ...items[idx], ...body };
      writeJSON('calendar.json', items);
      return sendJSON(res, items[idx]);
    }
    if (pathname.startsWith('/api/calendar/') && method === 'DELETE') {
      const id = pathname.split('/')[3];
      let items = readJSON('calendar.json');
      items = items.filter(i => i.id !== id);
      writeJSON('calendar.json', items);
      return sendJSON(res, { ok: true });
    }

    // Settings
    if (pathname === '/api/settings' && method === 'GET') {
      return sendJSON(res, readSettings());
    }
    if (pathname === '/api/settings' && method === 'PUT') {
      const body = await parseBody(req);
      writeJSON('settings.json', body);
      return sendJSON(res, body);
    }

    // Import
    if (pathname === '/api/import' && method === 'POST') {
      const parts = await parseBody(req);
      const filePart = parts.find(p => p.filename);
      const typePart = parts.find(p => p.name === 'type');
      if (!filePart) return sendError(res, 'No file uploaded');
      const importType = typePart ? typePart.data.toString() : 'properties';
      const ext = path.extname(filePart.filename).toLowerCase();
      let rows = [];
      if (ext === '.xlsx' || ext === '.xls') {
        const XLSX = (await import('xlsx')).default;
        const wb = XLSX.read(filePart.data, { type: 'buffer' });
        const sheetName = wb.SheetNames[0];
        rows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName]);
      } else if (ext === '.csv') {
        const text = filePart.data.toString('utf8');
        const lines = text.split('\n').filter(l => l.trim());
        if (lines.length < 2) return sendError(res, 'CSV is empty');
        const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
        for (let i = 1; i < lines.length; i++) {
          const vals = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
          const row = {};
          headers.forEach((h, j) => { row[h] = vals[j] || ''; });
          rows.push(row);
        }
      } else {
        return sendError(res, 'Only .xlsx, .xls, .csv supported');
      }

      const items = readJSON(importType + '.json');
      let count = 0;
      for (const row of rows) {
        const item = { id: genId(), createdAt: new Date().toISOString() };
        for (const [k, v] of Object.entries(row)) {
          const key = k.toLowerCase().trim();
          item[key] = v;
        }
        if (importType === 'properties') {
          item.price = parseFloat(item.price) || 0;
          item.size = parseFloat(item.size) || 0;
          item.rooms = parseInt(item.rooms) || 0;
          item.bathrooms = parseInt(item.bathrooms) || 0;
          if (!item.status) item.status = 'available';
        } else if (importType === 'clients') {
          item.budgetMin = parseFloat(item.budgetmin || item.budgetMin) || 0;
          item.budgetMax = parseFloat(item.budgetmax || item.budgetMax) || 0;
          item.preferredRooms = parseInt(item.preferredrooms || item.preferredRooms) || 0;
          if (!item.status) item.status = 'new';
        }
        items.push(item);
        count++;
      }
      writeJSON(importType + '.json', items);
      return sendJSON(res, { imported: count });
    }

    // Export
    if (pathname === '/api/export' && method === 'GET') {
      const type = url.searchParams.get('type') || 'properties';
      const items = readJSON(type + '.json');
      if (items.length === 0) {
        res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="${type}.csv"` });
        return res.end('');
      }
      const headers = Object.keys(items[0]);
      const bom = '﻿';
      let csv = bom + headers.join(',') + '\n';
      for (const item of items) {
        csv += headers.map(h => {
          let v = (item[h] ?? '').toString();
          if (v.includes(',') || v.includes('"') || v.includes('\n')) v = '"' + v.replace(/"/g, '""') + '"';
          return v;
        }).join(',') + '\n';
      }
      res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="${type}.csv"` });
      return res.end(csv);
    }

    // Dashboard stats
    if (pathname === '/api/stats' && method === 'GET') {
      const properties = readJSON('properties.json');
      const clients = readJSON('clients.json');
      const followups = readJSON('followups.json');
      const content = readJSON('content.json');
      const today = new Date().toISOString().slice(0, 10);
      const needFollowUp = clients.filter(c => {
        const fups = followups.filter(f => f.clientId === c.id && f.nextFollowUp);
        const latest = fups.sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
        return latest && latest.nextFollowUp <= today && !['closed', 'lost'].includes(c.status);
      });
      let totalUnits = 0;
      for (const p of properties) { if (p.status === 'available') for (const u of (p.units || [])) { if (u.status !== 'sold') totalUnits++; } }
      return sendJSON(res, {
        totalProperties: totalUnits,
        totalClients: clients.length,
        activeClients: clients.filter(c => !['closed', 'lost'].includes(c.status)).length,
        closedClients: clients.filter(c => c.status === 'closed').length,
        needFollowUp: needFollowUp.length,
        needFollowUpList: needFollowUp.slice(0, 10),
        contentDraft: content.filter(c => c.status !== 'published').length,
        recentClients: clients.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 5),
        statusBreakdown: {
          new: clients.filter(c => c.status === 'new').length,
          'sent-info': clients.filter(c => c.status === 'sent-info').length,
          viewed: clients.filter(c => c.status === 'viewed').length,
          considering: clients.filter(c => c.status === 'considering').length,
          closed: clients.filter(c => c.status === 'closed').length,
          lost: clients.filter(c => c.status === 'lost').length,
        }
      });
    }

    // File upload
    if (pathname === '/api/upload' && method === 'POST') {
      const parts = await parseBody(req);
      const filePart = parts.find(p => p.filename);
      if (!filePart) return sendError(res, 'No file');
      const ext = path.extname(filePart.filename).toLowerCase();
      const allowed = ['.jpg','.jpeg','.png','.gif','.webp','.mp4'];
      if (!allowed.includes(ext)) return sendError(res, 'Only images and videos allowed');
      const fname = genId() + ext;
      fs.writeFileSync(path.join(UPLOADS_DIR, fname), filePart.data);
      return sendJSON(res, { url: '/uploads/' + fname });
    }

    // Serve uploads
    if (pathname.startsWith('/uploads/')) {
      const fp = path.join(UPLOADS_DIR, pathname.replace('/uploads/', ''));
      if (fs.existsSync(fp)) return serveStatic(res, fp);
    }

    // Static files
    let filePath = pathname === '/' ? '/index.html' : pathname;
    filePath = path.join(PUBLIC_DIR, filePath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      return serveStatic(res, filePath);
    }

    res.writeHead(404);
    res.end('Not Found');
  } catch (err) {
    console.error(err);
    sendError(res, 'Server error', 500);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
