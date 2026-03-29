import { useState, useRef, useCallback } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Syne:wght@400;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0c0f;
    --surface: #111318;
    --surface2: #181c22;
    --border: #1e2530;
    --accent: #00e5ff;
    --accent2: #ff4060;
    --accent3: #39ff14;
    --text: #e0eaf5;
    --muted: #4a5568;
    --mono: 'Share Tech Mono', monospace;
    --sans: 'Syne', sans-serif;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--sans); }

  .app {
    min-height: 100vh;
    background: var(--bg);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 20px;
    position: relative;
    overflow: hidden;
  }

  .grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
    z-index: 0;
  }

  .scanline {
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.08) 2px,
      rgba(0,0,0,0.08) 4px
    );
    pointer-events: none;
    z-index: 1;
  }

  .glow-orb {
    position: fixed;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    filter: blur(120px);
    pointer-events: none;
    z-index: 0;
  }
  .orb1 { background: rgba(0,229,255,0.05); top: -200px; left: -200px; }
  .orb2 { background: rgba(255,64,96,0.04); bottom: -200px; right: -200px; }

  .container {
    width: 100%;
    max-width: 820px;
    position: relative;
    z-index: 2;
  }

  .header {
    text-align: center;
    margin-bottom: 48px;
  }

  .header-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(0,229,255,0.06);
    border: 1px solid rgba(0,229,255,0.2);
    color: var(--accent);
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 3px;
    padding: 6px 16px;
    border-radius: 2px;
    margin-bottom: 20px;
    text-transform: uppercase;
  }

  .header-badge::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent3);
    border-radius: 50%;
    animation: blink 1.4s infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.2; }
  }

  .title {
    font-size: clamp(28px, 5vw, 48px);
    font-weight: 800;
    letter-spacing: -1px;
    line-height: 1.1;
    color: var(--text);
    margin-bottom: 12px;
  }

  .title span {
    color: var(--accent);
    position: relative;
  }

  .subtitle {
    font-family: var(--mono);
    font-size: 13px;
    color: var(--muted);
    letter-spacing: 1px;
  }

  /* Tabs */
  .tabs {
    display: flex;
    gap: 0;
    margin-bottom: 32px;
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
    background: var(--surface);
  }

  .tab {
    flex: 1;
    padding: 14px 20px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .tab.active {
    background: var(--surface2);
    color: var(--accent);
  }

  .tab.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--accent);
  }

  .tab:hover:not(.active) {
    color: var(--text);
    background: rgba(255,255,255,0.02);
  }

  /* Panel */
  .panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
  }

  .panel-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 24px;
    border-bottom: 1px solid var(--border);
    background: var(--surface2);
  }

  .panel-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
  }

  .panel-title {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    flex: 1;
  }

  .panel-body {
    padding: 28px 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  /* Drop Zone */
  .drop-zone {
    border: 2px dashed var(--border);
    border-radius: 4px;
    padding: 40px 24px;
    text-align: center;
    cursor: pointer;
    transition: all 0.25s;
    position: relative;
    background: rgba(0,0,0,0.2);
  }

  .drop-zone:hover, .drop-zone.drag-over {
    border-color: var(--accent);
    background: rgba(0,229,255,0.04);
  }

  .drop-zone input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
    height: 100%;
  }

  .drop-icon {
    font-size: 36px;
    margin-bottom: 12px;
    display: block;
  }

  .drop-label {
    font-family: var(--mono);
    font-size: 13px;
    color: var(--muted);
    letter-spacing: 1px;
  }

  .drop-label strong {
    color: var(--accent);
    font-weight: 400;
  }

  .file-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 180px;
    overflow-y: auto;
  }

  .file-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 3px;
    font-family: var(--mono);
    font-size: 12px;
    color: var(--text);
    animation: slideIn 0.2s ease;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .file-icon { font-size: 16px; }
  .file-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .file-size { color: var(--muted); font-size: 11px; }
  .file-remove {
    background: none;
    border: none;
    color: var(--muted);
    cursor: pointer;
    font-size: 14px;
    padding: 2px 6px;
    border-radius: 2px;
    transition: all 0.15s;
  }
  .file-remove:hover { color: var(--accent2); background: rgba(255,64,96,0.1); }

  /* PIN Input */
  .pin-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .pin-label {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .pin-inputs {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .pin-digit {
    width: 52px;
    height: 60px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 4px;
    color: var(--accent);
    font-family: var(--mono);
    font-size: 24px;
    text-align: center;
    outline: none;
    transition: all 0.2s;
    caret-color: transparent;
  }

  .pin-digit:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 2px rgba(0,229,255,0.12);
  }

  .pin-digit.filled {
    border-color: rgba(0,229,255,0.4);
    background: rgba(0,229,255,0.05);
  }

  .pin-sep {
    color: var(--muted);
    font-family: var(--mono);
    font-size: 18px;
  }

  /* Strength bar */
  .strength-bar-wrap {
    display: flex;
    gap: 4px;
    margin-top: 4px;
  }
  .strength-seg {
    flex: 1;
    height: 3px;
    border-radius: 2px;
    background: var(--border);
    transition: background 0.3s;
  }
  .strength-seg.active.s1 { background: var(--accent2); }
  .strength-seg.active.s2 { background: #ffb347; }
  .strength-seg.active.s3 { background: var(--accent3); }
  .strength-seg.active.s4 { background: var(--accent); }

  .strength-label {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-top: 4px;
  }

  /* Action Button */
  .btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 16px 28px;
    border: none;
    border-radius: 4px;
    font-family: var(--mono);
    font-size: 13px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.22s;
    position: relative;
    overflow: hidden;
  }

  .btn-primary {
    background: var(--accent);
    color: #000;
    font-weight: 700;
  }

  .btn-primary:hover:not(:disabled) {
    background: #33eaff;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0,229,255,0.25);
  }

  .btn-primary:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    transform: none;
  }

  .btn-danger {
    background: transparent;
    border: 1px solid var(--accent2);
    color: var(--accent2);
  }

  .btn-danger:hover:not(:disabled) {
    background: rgba(255,64,96,0.1);
    box-shadow: 0 0 16px rgba(255,64,96,0.2);
  }

  .btn-danger:disabled { opacity: 0.3; cursor: not-allowed; }

  .btn-row {
    display: flex;
    gap: 12px;
  }

  /* Progress */
  .progress-wrap {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .progress-bar-bg {
    height: 4px;
    background: var(--border);
    border-radius: 2px;
    overflow: hidden;
  }

  .progress-bar-fill {
    height: 100%;
    border-radius: 2px;
    background: linear-gradient(90deg, var(--accent), var(--accent3));
    transition: width 0.3s ease;
    position: relative;
  }

  .progress-bar-fill::after {
    content: '';
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent3);
    box-shadow: 0 0 8px var(--accent3);
  }

  .progress-info {
    display: flex;
    justify-content: space-between;
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
  }

  /* Log */
  .log {
    background: #050709;
    border: 1px solid var(--border);
    border-radius: 3px;
    padding: 14px 16px;
    font-family: var(--mono);
    font-size: 11px;
    max-height: 140px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .log-entry {
    display: flex;
    gap: 12px;
    animation: fadeIn 0.2s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .log-time { color: var(--muted); min-width: 70px; }
  .log-msg { color: var(--text); flex: 1; }
  .log-msg.success { color: var(--accent3); }
  .log-msg.error { color: var(--accent2); }
  .log-msg.info { color: var(--accent); }

  /* Result Cards */
  .result-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  @media (max-width: 540px) { .result-grid { grid-template-columns: 1fr; } }

  .result-card {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    animation: slideIn 0.3s ease;
  }

  .result-card.ok { border-color: rgba(57,255,20,0.3); }
  .result-card.fail { border-color: rgba(255,64,96,0.3); }

  .result-filename {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .result-status {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .result-status.ok { color: var(--accent3); }
  .result-status.fail { color: var(--accent2); }

  .result-hash {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Download button inside card */
  .dl-btn {
    margin-top: 8px;
    padding: 7px 14px;
    background: rgba(0,229,255,0.08);
    border: 1px solid rgba(0,229,255,0.25);
    color: var(--accent);
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    border-radius: 3px;
    transition: all 0.18s;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .dl-btn:hover { background: rgba(0,229,255,0.15); }

  /* Status badge */
  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    border-radius: 2px;
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  .badge-idle { background: rgba(74,85,104,0.2); color: var(--muted); border: 1px solid var(--border); }
  .badge-working { background: rgba(0,229,255,0.1); color: var(--accent); border: 1px solid rgba(0,229,255,0.3); }
  .badge-done { background: rgba(57,255,20,0.08); color: var(--accent3); border: 1px solid rgba(57,255,20,0.3); }
  .badge-error { background: rgba(255,64,96,0.1); color: var(--accent2); border: 1px solid rgba(255,64,96,0.3); }

  /* Algorithm selector */
  .algo-row {
    display: flex;
    gap: 8px;
  }

  .algo-btn {
    flex: 1;
    padding: 10px;
    border-radius: 3px;
    border: 1px solid var(--border);
    background: var(--surface2);
    color: var(--muted);
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.18s;
    text-align: center;
  }

  .algo-btn.active {
    border-color: var(--accent);
    color: var(--accent);
    background: rgba(0,229,255,0.06);
  }

  .algo-btn:hover:not(.active) {
    border-color: rgba(255,255,255,0.1);
    color: var(--text);
  }

  /* Divider */
  .divider {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
  }
  .divider::before, .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* Info box */
  .info-box {
    background: rgba(0,229,255,0.04);
    border: 1px solid rgba(0,229,255,0.15);
    border-radius: 3px;
    padding: 12px 16px;
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
    line-height: 1.7;
  }
  .info-box strong { color: var(--accent); font-weight: 400; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
`;

// --- Crypto helpers (Web Crypto API) ---
async function deriveKey(pin, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

async function encryptData(data, pin) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(pin, salt);
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, data);
  // Pack: [4-byte magic][16-byte salt][12-byte iv][ciphertext]
  const magic = new Uint8Array([0x45, 0x4e, 0x43, 0x52]); // ENCR
  const out = new Uint8Array(4 + 16 + 12 + ciphertext.byteLength);
  out.set(magic, 0);
  out.set(salt, 4);
  out.set(iv, 20);
  out.set(new Uint8Array(ciphertext), 32);
  return out;
}

async function decryptData(data, pin) {
  const magic = new Uint8Array([0x45, 0x4e, 0x43, 0x52]);
  const header = data.slice(0, 4);
  for (let i = 0; i < 4; i++) if (header[i] !== magic[i]) throw new Error("Invalid encrypted file");
  const salt = data.slice(4, 20);
  const iv = data.slice(20, 32);
  const ciphertext = data.slice(32);
  const key = await deriveKey(pin, salt);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
  return new Uint8Array(plain);
}

function toHex(buf) {
  return Array.from(buf.slice(0, 8)).map(b => b.toString(16).padStart(2, '0')).join('') + '...';
}

function fmtBytes(b) {
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / 1024 / 1024).toFixed(2) + ' MB';
}

function fmtTime() {
  const d = new Date();
  return `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}`;
}

const PIN_LENGTH = 6;

export default function App() {
  const [tab, setTab] = useState('encrypt');
  const [files, setFiles] = useState([]);
  const [pin, setPin] = useState(Array(PIN_LENGTH).fill(''));
  const [confirmPin, setConfirmPin] = useState(Array(PIN_LENGTH).fill(''));
  const [status, setStatus] = useState('idle'); // idle | working | done | error
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState([]);
  const [log, setLog] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const pinRefs = useRef([]);
  const confirmRefs = useRef([]);
  const fileInputRef = useRef();

  const addLog = (msg, type = 'default') => {
    setLog(prev => [...prev.slice(-50), { time: fmtTime(), msg, type }]);
  };

  const pinStr = pin.join('');
  const confirmStr = confirmPin.join('');
  const pinFull = pinStr.length === PIN_LENGTH;
  const pinMatch = tab === 'encrypt' ? (pinFull && confirmStr.length === PIN_LENGTH && pinStr === confirmStr) : pinFull;

  const pinStrength = () => {
    if (!pinFull) return 0;
    const unique = new Set(pinStr).size;
    if (unique === 1) return 1;
    if (unique <= 2) return 2;
    if (unique <= 4) return 3;
    return 4;
  };

  const strengthLabels = ['', 'WEAK', 'FAIR', 'GOOD', 'STRONG'];

  const handlePinInput = (arr, setArr, refs, idx, val) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...arr];
    next[idx] = digit;
    setArr(next);
    if (digit && idx < PIN_LENGTH - 1) refs.current[idx + 1]?.focus();
  };

  const handlePinKey = (arr, setArr, refs, idx, e) => {
    if (e.key === 'Backspace' && !arr[idx] && idx > 0) {
      const next = [...arr];
      next[idx - 1] = '';
      setArr(next);
      refs.current[idx - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && idx > 0) refs.current[idx - 1]?.focus();
    if (e.key === 'ArrowRight' && idx < PIN_LENGTH - 1) refs.current[idx + 1]?.focus();
  };

  const handleFiles = (incoming) => {
    const newFiles = Array.from(incoming).map(f => ({ file: f, id: Math.random().toString(36).slice(2) }));
    setFiles(prev => [...prev, ...newFiles]);
    newFiles.forEach(f => addLog(`Added: ${f.file.name} (${fmtBytes(f.file.size)})`, 'info'));
  };

  const removeFile = (id) => setFiles(prev => prev.filter(f => f.id !== id));

  const getFileIcon = (name) => {
    const ext = name.split('.').pop().toLowerCase();
    if (['jpg','jpeg','png','gif','webp','svg'].includes(ext)) return '🖼️';
    if (['pdf'].includes(ext)) return '📄';
    if (['zip','rar','tar','gz','7z'].includes(ext)) return '🗜️';
    if (['mp4','mov','avi','mkv'].includes(ext)) return '🎬';
    if (['mp3','wav','flac','aac'].includes(ext)) return '🎵';
    if (['enc','encr'].includes(ext)) return '🔒';
    if (['txt','md','csv'].includes(ext)) return '📝';
    if (['js','ts','py','html','css','json'].includes(ext)) return '💻';
    return '📁';
  };

  const runEncrypt = async () => {
    if (!files.length || !pinMatch) return;
    setStatus('working');
    setResults([]);
    setProgress(0);
    addLog('Initiating encryption sequence...', 'info');
    addLog(`PIN derived key: PBKDF2-SHA256 / AES-256-GCM`, 'info');

    const res = [];
    for (let i = 0; i < files.length; i++) {
      const { file } = files[i];
      try {
        addLog(`Encrypting: ${file.name}`);
        const raw = new Uint8Array(await file.arrayBuffer());
        const enc = await encryptData(raw, pinStr);
        const blob = new Blob([enc], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        res.push({ name: file.name + '.enc', url, ok: true, hash: toHex(enc), size: enc.byteLength });
        addLog(`✓ Encrypted: ${file.name} → ${fmtBytes(enc.byteLength)}`, 'success');
      } catch (e) {
        res.push({ name: file.name, ok: false, error: e.message });
        addLog(`✗ Failed: ${file.name} — ${e.message}`, 'error');
      }
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }
    setResults(res);
    setStatus('done');
    addLog(`Encryption complete. ${res.filter(r=>r.ok).length}/${files.length} files secured.`, 'success');
  };

  const runDecrypt = async () => {
    if (!files.length || !pinFull) return;
    setStatus('working');
    setResults([]);
    setProgress(0);
    addLog('Initiating decryption sequence...', 'info');

    const res = [];
    for (let i = 0; i < files.length; i++) {
      const { file } = files[i];
      try {
        addLog(`Decrypting: ${file.name}`);
        const raw = new Uint8Array(await file.arrayBuffer());
        const plain = await decryptData(raw, pinStr);
        const outName = file.name.endsWith('.enc') ? file.name.slice(0, -4) : file.name + '.dec';
        const blob = new Blob([plain], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        res.push({ name: outName, url, ok: true, hash: toHex(plain), size: plain.byteLength });
        addLog(`✓ Decrypted: ${file.name} → ${fmtBytes(plain.byteLength)}`, 'success');
      } catch (e) {
        res.push({ name: file.name, ok: false, error: 'Wrong PIN or corrupted file' });
        addLog(`✗ Access denied: ${file.name} — Wrong PIN or invalid format`, 'error');
      }
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }
    setResults(res);
    setStatus(res.some(r => !r.ok) ? 'error' : 'done');
    addLog(`Decryption complete. ${res.filter(r=>r.ok).length}/${files.length} files recovered.`, res.some(r=>!r.ok) ? 'error' : 'success');
  };

  const reset = () => {
    setFiles([]);
    setPin(Array(PIN_LENGTH).fill(''));
    setConfirmPin(Array(PIN_LENGTH).fill(''));
    setStatus('idle');
    setProgress(0);
    setResults([]);
    addLog('System reset.', 'info');
  };

  const canRun = files.length > 0 && (tab === 'encrypt' ? pinMatch : pinFull) && status !== 'working';

  const str = pinStrength();

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="grid-bg" />
        <div className="scanline" />
        <div className="glow-orb orb1" />
        <div className="glow-orb orb2" />

        <div className="container">
          <div className="header">
            <div className="header-badge">SECURE · AES-256-GCM · PBKDF2</div>
            <h1 className="title">
              PIN <span>Vault</span>
            </h1>
            <p className="subtitle">// FILE & FOLDER ENCRYPTION SYSTEM</p>
          </div>

          <div className="tabs">
            <button className={`tab ${tab === 'encrypt' ? 'active' : ''}`} onClick={() => { setTab('encrypt'); reset(); }}>
              🔒 Encrypt
            </button>
            <button className={`tab ${tab === 'decrypt' ? 'active' : ''}`} onClick={() => { setTab('decrypt'); reset(); }}>
              🔓 Decrypt
            </button>
          </div>

          {/* Main Panel */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-dot" style={{ background: '#ff4060' }} />
              <div className="panel-dot" style={{ background: '#ffb347' }} />
              <div className="panel-dot" style={{ background: '#39ff14' }} />
              <span className="panel-title">{tab === 'encrypt' ? 'ENCRYPT_FILES.exe' : 'DECRYPT_FILES.exe'}</span>
              <span className={`status-badge badge-${status}`}>
                {status === 'working' && '⚙ Processing'}
                {status === 'done' && '✓ Complete'}
                {status === 'error' && '✗ Errors'}
                {status === 'idle' && '○ Ready'}
              </span>
            </div>

            <div className="panel-body">
              {/* File Drop */}
              <div
                className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={e => handleFiles(e.target.files)}
                />
                <span className="drop-icon">📂</span>
                <p className="drop-label">
                  <strong>Drop files here</strong> or click to browse<br />
                  {tab === 'decrypt' ? 'Select .enc files to decrypt' : 'Select any files to encrypt'}
                </p>
              </div>

              {files.length > 0 && (
                <div className="file-list">
                  {files.map(({ file, id }) => (
                    <div className="file-item" key={id}>
                      <span className="file-icon">{getFileIcon(file.name)}</span>
                      <span className="file-name">{file.name}</span>
                      <span className="file-size">{fmtBytes(file.size)}</span>
                      <button className="file-remove" onClick={() => removeFile(id)} title="Remove">✕</button>
                    </div>
                  ))}
                </div>
              )}

              <div className="divider">Authentication PIN</div>

              {/* PIN Entry */}
              <div className="pin-section">
                <label className="pin-label">
                  🔑 {tab === 'encrypt' ? 'Set PIN' : 'Enter PIN'} ({PIN_LENGTH} digits)
                </label>
                <div className="pin-inputs">
                  {pin.map((d, i) => (
                    <input
                      key={i}
                      ref={el => pinRefs.current[i] = el}
                      className={`pin-digit ${d ? 'filled' : ''}`}
                      type="password"
                      inputMode="numeric"
                      maxLength={1}
                      value={d}
                      onChange={e => handlePinInput(pin, setPin, pinRefs, i, e.target.value)}
                      onKeyDown={e => handlePinKey(pin, setPin, pinRefs, i, e)}
                    />
                  ))}
                </div>
                {tab === 'encrypt' && pinFull && (
                  <>
                    <div className="strength-bar-wrap">
                      {[1,2,3,4].map(s => (
                        <div key={s} className={`strength-seg ${str >= s ? `active s${s}` : ''}`} />
                      ))}
                    </div>
                    <div className="strength-label">PIN Strength: {strengthLabels[str]}</div>
                  </>
                )}
              </div>

              {tab === 'encrypt' && (
                <div className="pin-section">
                  <label className="pin-label">🔑 Confirm PIN</label>
                  <div className="pin-inputs">
                    {confirmPin.map((d, i) => (
                      <input
                        key={i}
                        ref={el => confirmRefs.current[i] = el}
                        className={`pin-digit ${d ? 'filled' : ''} ${confirmStr.length === PIN_LENGTH && confirmStr !== pinStr ? 'error-pin' : ''}`}
                        type="password"
                        inputMode="numeric"
                        maxLength={1}
                        value={d}
                        onChange={e => handlePinInput(confirmPin, setConfirmPin, confirmRefs, i, e.target.value)}
                        onKeyDown={e => handlePinKey(confirmPin, setConfirmPin, confirmRefs, i, e)}
                      />
                    ))}
                  </div>
                  {confirmStr.length === PIN_LENGTH && confirmStr !== pinStr && (
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--accent2)', letterSpacing: '1px' }}>
                      ✗ PINs do not match
                    </div>
                  )}
                  {pinMatch && (
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--accent3)', letterSpacing: '1px' }}>
                      ✓ PINs match
                    </div>
                  )}
                </div>
              )}

              <div className="divider">Actions</div>

              {/* Progress */}
              {status === 'working' && (
                <div className="progress-wrap">
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                  </div>
                  <div className="progress-info">
                    <span>{tab === 'encrypt' ? 'Encrypting...' : 'Decrypting...'}</span>
                    <span>{progress}%</span>
                  </div>
                </div>
              )}

              <div className="btn-row">
                <button
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  disabled={!canRun}
                  onClick={tab === 'encrypt' ? runEncrypt : runDecrypt}
                >
                  {tab === 'encrypt' ? '🔒 Encrypt Files' : '🔓 Decrypt Files'}
                </button>
                <button className="btn btn-danger" onClick={reset} disabled={status === 'working'}>
                  ↺ Reset
                </button>
              </div>

              {/* Results */}
              {results.length > 0 && (
                <>
                  <div className="divider">Results</div>
                  <div className="result-grid">
                    {results.map((r, i) => (
                      <div key={i} className={`result-card ${r.ok ? 'ok' : 'fail'}`}>
                        <div className="result-filename">{r.ok ? getFileIcon(r.name) : '⚠️'} {r.name}</div>
                        <div className={`result-status ${r.ok ? 'ok' : 'fail'}`}>
                          {r.ok ? '✓ ' + (tab === 'encrypt' ? 'Encrypted' : 'Decrypted') : '✗ Failed'}
                        </div>
                        {r.ok && <div className="result-hash">Hash: {r.hash} · {fmtBytes(r.size)}</div>}
                        {!r.ok && <div className="result-hash" style={{color:'var(--accent2)'}}>{r.error}</div>}
                        {r.ok && (
                          <a className="dl-btn" href={r.url} download={r.name}>
                            ⬇ Download {r.name}
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Log */}
              {log.length > 0 && (
                <>
                  <div className="divider">System Log</div>
                  <div className="log">
                    {log.map((e, i) => (
                      <div key={i} className="log-entry">
                        <span className="log-time">[{e.time}]</span>
                        <span className={`log-msg ${e.type}`}>{e.msg}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="info-box">
                <strong>Security:</strong> AES-256-GCM encryption · PBKDF2 key derivation (310,000 iterations) ·
                Unique salt + IV per file · All operations run locally in your browser — <strong>no data is uploaded</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
