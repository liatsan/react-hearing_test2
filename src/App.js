import React, { useState, useRef, useCallback } from "react";

const FREQUENCIES = [250, 500, 1000, 2000, 4000, 8000];
const FREQ_SHORT = ["250", "500", "1K", "2K", "4K", "8K"];
const FREQ_LABELS = ["250Hz", "500Hz", "1KHz", "2KHz", "4KHz", "8KHz"];

const T = {
  appTitle: "\u05d1\u05d3\u05d9\u05e7\u05ea \u05e9\u05de\u05d9\u05e2\u05d4",
  leftEar: "\u05d0\u05d5\u05d6\u05df \u05e9\u05de\u05d0\u05dc",
  rightEar: "\u05d0\u05d5\u05d6\u05df \u05d9\u05de\u05d9\u05df",
  leftShort: "\u05e9\u05de\u05d0\u05dc",
  rightShort: "\u05d9\u05de\u05d9\u05df",
  freq: "\u05ea\u05d3\u05e8",
  progress: "\u05d4\u05ea\u05e7\u05d3\u05de\u05d5\u05ea",
  heard: "\u2713 \u05e9\u05de\u05e2\u05ea\u05d9",
  notHeard: "\u2715 \u05dc\u05d0 \u05e9\u05de\u05e2\u05ea\u05d9",
  playAgain: "\u21ba \u05e0\u05d2\u05df \u05e9\u05d5\u05d1",
  play: "\u25b6 \u05e0\u05d2\u05df \u05e6\u05dc\u05d9\u05dc",
  playing: "\u25b6 \u05de\u05e0\u05d2\u05df...",
  louder: "\u2191 \u05de\u05d2\u05d1\u05d9\u05e8 \u05e2\u05d5\u05e6\u05de\u05d4...",
  failed: "\u05dc\u05d0 \u05e0\u05e9\u05de\u05e2 \u05d1\u05e2\u05d5\u05e6\u05de\u05d4 \u05de\u05e7\u05e1\u05d9\u05de\u05dc\u05d9\u05ea - \u05d9\u05e1\u05d5\u05de\u05df \u05dc\u05d7\u05d6\u05e8\u05d4",
  startTest: "\u05d4\u05ea\u05d7\u05dc \u05d1\u05d3\u05d9\u05e7\u05d4 \u2190",
  ready: "\u2713 \u05de\u05d5\u05db\u05df/\u05d4 - \u05d4\u05ea\u05d7\u05dc \u05d1\u05d3\u05d9\u05e7\u05d4",
  playDemo: "\u25b6 \u05e0\u05d2\u05df \u05e6\u05dc\u05d9\u05dc \u05dc\u05d3\u05d5\u05d2\u05de\u05d0 (100 dB)",
  famTitle: "\u05e9\u05dc\u05d1 \u05d4\u05d9\u05db\u05e8\u05d5\u05ea \u05e2\u05dd \u05d4\u05e6\u05dc\u05d9\u05dc",
  famDesc: "\u05d4\u05d0\u05d6\u05df/\u05d9 \u05dc\u05e6\u05dc\u05d9\u05dc \u05d1\u05e2\u05d5\u05e6\u05de\u05d4 \u05de\u05e7\u05e1\u05d9\u05de\u05dc\u05d9\u05ea. \u05e0\u05d2\u05df/\u05d9 \u05e9\u05d5\u05d1 \u05e2\u05d3 \u05e9\u05de\u05db\u05d9\u05e8\u05d9\u05dd \u05d0\u05d5\u05ea\u05d5.",
  didYouHear: "? \u05d4\u05d0\u05dd \u05e9\u05de\u05e2\u05ea",
  retryTitle: "\u05d7\u05d6\u05e8\u05d4 \u05e2\u05dc \u05ea\u05d3\u05e8\u05d9\u05dd \u05e9\u05dc\u05d0 \u05e0\u05e9\u05de\u05e2\u05d5",
  retryDesc: "\u05ea\u05d3\u05e8 \u05d6\u05d4 \u05dc\u05d0 \u05e0\u05e9\u05de\u05e2 - \u05e0\u05e1\u05d4/\u05d9 \u05e9\u05d5\u05d1",
  resultsTitle: "\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05d4\u05d1\u05d3\u05d9\u05e7\u05d4",
  downloadReport: "\u2193 \u05d4\u05d5\u05e8\u05d3 \u05d3\u05d5\u05d7 (PNG)",
  newTest: "\u21ba \u05d1\u05d3\u05d9\u05e7\u05d4 \u05d7\u05d3\u05e9\u05d4",
  patientPlaceholder: "\u05e9\u05dd \u05d4\u05e0\u05d1\u05d3\u05e7 (\u05d0\u05d5\u05e4\u05e6\u05d9\u05d5\u05e0\u05dc\u05d9)",
  warning: "\u26a0\ufe0f \u05d1\u05d3\u05d9\u05e7\u05d4 \u05d6\u05d5 \u05d0\u05d9\u05e0\u05d4 \u05de\u05d4\u05d5\u05d5\u05d4 \u05d0\u05d1\u05d7\u05d5\u05df \u05e8\u05e4\u05d5\u05d0\u05d9. \u05dc\u05d0\u05d1\u05d7\u05d5\u05df \u05de\u05e7\u05e6\u05d5\u05e2\u05d9 \u05e4\u05e0\u05d4/\u05d9 \u05dc\u05d0\u05d5\u05d3\u05d9\u05d5\u05dc\u05d5\u05d2.",
  connectEarphones: "\u2746  \u05d7\u05d1\u05e8/\u05d9 \u05d0\u05d5\u05d6\u05e0\u05d9\u05d5\u05ea \u05dc\u05e4\u05e0\u05d9 \u05ea\u05d7\u05d9\u05dc\u05ea \u05d4\u05d1\u05d3\u05d9\u05e7\u05d4",
  introLine2: "\u2746  \u05dc\u05e4\u05e0\u05d9 \u05db\u05dc \u05ea\u05d3\u05e8 - \u05e9\u05de\u05e2/\u05d9 \u05d3\u05d5\u05d2\u05de\u05d0 \u05d1\u05e2\u05d5\u05e6\u05de\u05d4 \u05de\u05dc\u05d0\u05d4",
  introLine3: "\u2746  \u05e6\u05dc\u05d9\u05dc\u05d9\u05dd \u05de\u05e7\u05d5\u05d8\u05e2\u05d9\u05dd - 3 \u05e4\u05d5\u05dc\u05e1\u05d9\u05dd \u05e7\u05e6\u05e8\u05d9\u05dd",
  introLine4: "\u2746  \u05ea\u05d3\u05e8\u05d9\u05dd \u05e9\u05dc\u05d0 \u05e0\u05e9\u05de\u05e2\u05d5 \u05d9\u05d5\u05e6\u05e2\u05d5 \u05dc\u05d7\u05d6\u05e8\u05d4",
  introLine5: "\u2746  \u05d1\u05e1\u05d9\u05d5\u05dd \u05e0\u05d9\u05ea\u05df \u05dc\u05d4\u05d5\u05e8\u05d9\u05d3 \u05d3\u05d5\u05d7 \u05de\u05e7\u05e6\u05d5\u05e2\u05d9",
  normal: "\u05e9\u05de\u05d9\u05e2\u05d4 \u05ea\u05e7\u05d9\u05e0\u05d4",
  mild: "\u05d9\u05e8\u05d9\u05d3\u05d4 \u05e7\u05dc\u05d4",
  moderate: "\u05d9\u05e8\u05d9\u05d3\u05d4 \u05d1\u05d9\u05e0\u05d5\u05e0\u05d9\u05ea",
  modSevere: "\u05d9\u05e8\u05d9\u05d3\u05d4 \u05d1\u05d9\u05e0\u05d5\u05e0\u05d9\u05ea-\u05d7\u05de\u05d5\u05e8\u05d4",
  severe: "\u05d9\u05e8\u05d9\u05d3\u05d4 \u05d7\u05de\u05d5\u05e8\u05d4",
  profound: "\u05d9\u05e8\u05d9\u05d4 \u05e2\u05de\u05d5\u05e7\u05d4",
  dbHl: "dB HL",
  audiogram: "AUDIOGRAM",
  reportTitle: "\u05d3\u05d5\u05d7 \u05d1\u05d3\u05d9\u05e7\u05d7 \u05e9\u05de\u05d9\u05e2\u05d4",
  patient: "\u05e0\u05d1\u05d3\u05e7: ",
  avgDb: "\u05de\u05de\u05d5\u05e6\u05e2 dB HL",
  classification: "\u05e1\u05d9\u05d5\u05d5\u05d2",
  freqHz: "\u05ea\u05d3\u05e8 (Hz)",
  levelDb: "\u05e8\u05de\u05ea \u05e9\u05de\u05d9\u05e2\u05d4 (dB HL)",
  disclaimer: "\u26a0 \u05d1\u05d3\u05d9\u05e7\u05d4 \u05d6\u05d5 \u05d4\u05d9\u05d0 \u05d4\u05e2\u05e8\u05db\u05d4 \u05db\u05dc\u05dc\u05d9\u05ea \u05d1\u05dc\u05d1\u05d3 \u05d5\u05d0\u05d9\u05e0\u05d4 \u05de\u05d4\u05d5\u05d5\u05d4 \u05d0\u05d1\u05d7\u05d5\u05df \u05e8\u05e4\u05d5\u05d0\u05d9. \u05dc\u05d0\u05d1\u05d7\u05d5\u05df \u05de\u05d3\u05d5\u05d9\u05e7 \u05e4\u05e0\u05d4/\u05d9 \u05dc\u05d0\u05d5\u05d3\u05d9\u05d5\u05dc\u05d5\u05d2 \u05de\u05d5\u05e1\u05de\u05da.",
  ofTotal: "\u05de\u05ea\u05d5\u05da",
  retryNote: "\u05ea\u05d3\u05e8 \u05d6\u05d4 \u05dc\u05d0 \u05e0\u05e9\u05de\u05e2 \u05d1\u05d1\u05d3\u05d9\u05e7\u05d4 - \u05e0\u05e1\u05d4/\u05d9 \u05e9\u05d5\u05d1",
  resultsByFreq: "\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05dc\u05e4\u05d9 \u05ea\u05d3\u05e8 (dB HL)",
  scale: "\u05e1\u05d5\u05dc\u05dd \u05e1\u05d9\u05d5\u05d5\u05d2",
};

const HEARING_ZONES = [
  { max: 25,  label: T.normal,     labelEn: "Normal",          color: "#00c853" },
  { max: 40,  label: T.mild,       labelEn: "Mild Loss",       color: "#aeea00" },
  { max: 55,  label: T.moderate,   labelEn: "Moderate Loss",   color: "#ffd600" },
  { max: 70,  label: T.modSevere,  labelEn: "Mod-Severe",      color: "#ff6d00" },
  { max: 90,  label: T.severe,     labelEn: "Severe Loss",     color: "#dd2c00" },
  { max: 101, label: T.profound,   labelEn: "Profound Loss",   color: "#880e4f" },
];

function getZone(db) {
  return HEARING_ZONES.find(z => db <= z.max) || HEARING_ZONES[HEARING_ZONES.length - 1];
}
function getAvg(res) {
  const v = Object.values(res).filter(x => x !== null && x !== undefined);
  if (!v.length) return null;
  return Math.round(v.reduce((a, b) => a + b, 0) / v.length);
}

function useAudio() {
  const ctxRef = useRef(null);
  const nodesRef = useRef([]);
  const timerRef = useRef(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current || ctxRef.current.state === "closed")
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const stop = useCallback(() => {
    nodesRef.current.forEach(({ osc, gain }) => {
      try { gain.gain.cancelScheduledValues(0); gain.gain.setValueAtTime(0, 0); } catch {}
      try { osc.stop(); osc.disconnect(); } catch {}
      try { gain.disconnect(); } catch {}
    });
    nodesRef.current = [];
    clearTimeout(timerRef.current);
  }, []);

  const playPulsed = useCallback((freq, db, ear, onDone, onPulse) => {
    stop();
    const c = getCtx();
    const linear = Math.pow(10, (db - 100) / 20) * 0.5;
    const pan = ear === "left" ? -1 : 1;
    const ON = 0.35, OFF = 0.25, N = 3;
    const now = c.currentTime;
    for (let i = 0; i < N; i++) {
      const t = now + i * (ON + OFF);
      const osc = c.createOscillator();
      const g = c.createGain();
      const p = c.createStereoPanner();
      p.pan.value = pan;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(linear, t + 0.02);
      g.gain.setValueAtTime(linear, t + ON - 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + ON);
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(g); g.connect(p); p.connect(c.destination);
      osc.start(t); osc.stop(t + ON + 0.01);
      nodesRef.current.push({ osc, gain: g });
      if (onPulse) {
        setTimeout(() => onPulse(i + 1), i * (ON + OFF) * 1000);
        setTimeout(() => onPulse(0), (i * (ON + OFF) + ON) * 1000);
      }
    }
    timerRef.current = setTimeout(() => { if (onDone) onDone(); }, N * (ON + OFF) * 1000 + 100);
  }, [getCtx, stop]);

  return { playPulsed, stop };
}

function exportAudiogram(results, patientName) {
  const W = 794, H = 980;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext("2d");

  c.fillStyle = "#ffffff";
  c.fillRect(0, 0, W, H);

  c.fillStyle = "#0a1628";
  c.fillRect(0, 0, W, 72);
  c.fillStyle = "#00c8ff";
  c.font = "bold 24px Arial";
  c.textAlign = "right";
  c.fillText(T.reportTitle, W - 40, 38);
  c.fillStyle = "#aaaaaa";
  c.font = "12px Arial";
  const now = new Date();
  c.fillText(now.toLocaleDateString("he-IL") + "  " + now.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" }), W - 40, 58);
  if (patientName) {
    c.textAlign = "left";
    c.fillStyle = "#a0d8ff";
    c.font = "14px Arial";
    c.fillText(T.patient + patientName, 40, 44);
  }

  const GX = 72, GY = 92, GW = 570, GH = 400;
  const DB_MIN = -10, DB_MAX = 110;
  const fx = i => GX + (i / (FREQUENCIES.length - 1)) * GW;
  const dy = db => GY + ((db - DB_MIN) / (DB_MAX - DB_MIN)) * GH;

  [[-10,25,"#e8f5e9"],[25,40,"#f9fbe7"],[40,55,"#fffde7"],[55,70,"#fff3e0"],[70,90,"#fbe9e7"],[90,110,"#fce4ec"]].forEach(([a,b,cl]) => {
    c.fillStyle = cl;
    c.fillRect(GX, dy(a), GW, dy(b) - dy(a));
  });

  c.strokeStyle = "#dddddd"; c.lineWidth = 0.5;
  for (let db = 0; db <= 110; db += 10) { c.beginPath(); c.moveTo(GX, dy(db)); c.lineTo(GX + GW, dy(db)); c.stroke(); }
  FREQUENCIES.forEach((_, i) => { c.beginPath(); c.moveTo(fx(i), GY); c.lineTo(fx(i), GY + GH); c.stroke(); });
  c.strokeStyle = "#333333"; c.lineWidth = 2;
  c.strokeRect(GX, GY, GW, GH);

  c.fillStyle = "#333333"; c.font = "11px Arial"; c.textAlign = "right";
  for (let db = 0; db <= 110; db += 10) c.fillText(db, GX - 7, dy(db) + 4);
  c.save(); c.translate(18, GY + GH / 2); c.rotate(-Math.PI / 2);
  c.textAlign = "center"; c.font = "12px Arial"; c.fillStyle = "#555555";
  c.fillText(T.levelDb, 0, 0); c.restore();

  c.textAlign = "center"; c.font = "12px Arial"; c.fillStyle = "#333333";
  FREQUENCIES.forEach((f, i) => c.fillText(f >= 1000 ? (f / 1000) + "K" : f, fx(i), GY + GH + 20));
  c.fillText(T.freqHz, GX + GW / 2, GY + GH + 38);

  c.textAlign = "left"; c.font = "9px Arial";
  HEARING_ZONES.forEach(z => {
    const mid = z.max === 25 ? 12 : z.max === 40 ? 32 : z.max === 55 ? 47 : z.max === 70 ? 62 : z.max === 90 ? 80 : 100;
    c.fillStyle = z.color;
    c.fillText(z.labelEn, GX + GW + 6, dy(mid) + 4);
  });

  ["left", "right"].forEach(side => {
    const color = side === "left" ? "#1565c0" : "#c62828";
    const sym = side === "left" ? "X" : "O";
    const pts = FREQUENCIES.map((f, i) => {
      const db = results[side][f];
      if (db == null) return null;
      return { x: fx(i), y: dy(db) };
    }).filter(Boolean);
    if (!pts.length) return;
    if (pts.length > 1) {
      c.strokeStyle = color; c.lineWidth = 2.5;
      c.setLineDash(side === "right" ? [7, 5] : []);
      c.beginPath(); pts.forEach((p, i) => i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)); c.stroke();
      c.setLineDash([]);
    }
    pts.forEach(p => {
      c.fillStyle = color; c.font = "bold 14px Arial"; c.textAlign = "center";
      c.fillText(sym, p.x, p.y + 5);
    });
  });

  const LY = GY + GH + 52;
  c.fillStyle = "#0a1628"; c.fillRect(GX, LY, GW, 55);
  c.fillStyle = "#ffffff"; c.font = "bold 12px Arial"; c.textAlign = "left";
  c.fillStyle = "#1565c0"; c.font = "bold 14px Arial"; c.fillText("X", GX + 10, LY + 20);
  c.fillStyle = "#ffffff"; c.font = "12px Arial"; c.fillText(T.leftEar, GX + 28, LY + 20);
  c.strokeStyle = "#c62828"; c.lineWidth = 2; c.setLineDash([6, 4]);
  c.beginPath(); c.moveTo(GX + 160, LY + 14); c.lineTo(GX + 195, LY + 14); c.stroke(); c.setLineDash([]);
  c.fillStyle = "#c62828"; c.font = "bold 14px Arial"; c.fillText("O", GX + 178, LY + 20);
  c.fillStyle = "#ffffff"; c.font = "12px Arial"; c.fillText(T.rightEar, GX + 200, LY + 20);
  HEARING_ZONES.forEach((z, i) => {
    c.fillStyle = z.color; c.fillRect(GX + 8 + i * 90, LY + 32, 11, 11);
    c.fillStyle = "#ffffff"; c.font = "9px Arial"; c.fillText(z.labelEn, GX + 22 + i * 90, LY + 42);
  });

  const TY = LY + 72;
  const rows = [
    ["", T.leftEar, T.rightEar],
    [T.avgDb, getAvg(results.left) != null ? getAvg(results.left) + " dB" : "---", getAvg(results.right) != null ? getAvg(results.right) + " dB" : "---"],
    [T.classification, getAvg(results.left) != null ? getZone(getAvg(results.left)).label : "---", getAvg(results.right) != null ? getZone(getAvg(results.right)).label : "---"],
  ];
  const cws = [GW * 0.4, GW * 0.3, GW * 0.3];
  rows.forEach((row, ri) => {
    row.forEach((cell, ci) => {
      const rx = GX + cws.slice(0, ci).reduce((a, b) => a + b, 0);
      const ry = TY + ri * 28;
      c.fillStyle = ri === 0 ? "#1a2a4a" : ri % 2 === 0 ? "#f0f4f8" : "#ffffff";
      c.fillRect(rx, ry, cws[ci], 28);
      c.strokeStyle = "#cccccc"; c.lineWidth = 0.5; c.strokeRect(rx, ry, cws[ci], 28);
      c.textAlign = "center";
      if (ri === 0) { c.fillStyle = "#00c8ff"; c.font = "bold 11px Arial"; }
      else if (ci > 0 && ri === 2) {
        const avg = ci === 1 ? getAvg(results.left) : getAvg(results.right);
        c.fillStyle = avg != null ? getZone(avg).color : "#333333";
        c.font = "bold 11px Arial";
      } else { c.fillStyle = "#1a2a4a"; c.font = "11px Arial"; }
      c.fillText(String(cell), rx + cws[ci] / 2, ry + 19);
    });
  });

  const FY = TY + rows.length * 28 + 16;
  const ftCW = GW / (FREQUENCIES.length + 1);
  [
    [T.freqHz, ...FREQ_LABELS],
    [T.leftEar, ...FREQUENCIES.map(f => results.left[f] != null ? results.left[f] : "---")],
    [T.rightEar, ...FREQUENCIES.map(f => results.right[f] != null ? results.right[f] : "---")],
  ].forEach((row, ri) => {
    row.forEach((cell, ci) => {
      const rx = GX + ci * ftCW, ry = FY + ri * 26;
      c.fillStyle = ri === 0 ? "#1a2a4a" : ri === 1 ? "#e3f0ff" : "#ffeaea";
      c.fillRect(rx, ry, ftCW, 26);
      c.strokeStyle = "#cccccc"; c.lineWidth = 0.5; c.strokeRect(rx, ry, ftCW, 26);
      c.fillStyle = ri === 0 ? "#00c8ff" : ci === 0 ? "#1a2a4a" : ri === 1 ? "#1565c0" : "#c62828";
      c.font = (ri === 0 || ci === 0) ? "bold 10px Arial" : "11px Arial";
      c.textAlign = "center";
      c.fillText(String(cell), rx + ftCW / 2, ry + 18);
    });
  });

  c.fillStyle = "#aaaaaa"; c.font = "10px Arial"; c.textAlign = "center";
  c.fillText(T.disclaimer, W / 2, H - 15);

  return canvas;
}

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [ear, setEar] = useState("left");
  const [freqIdx, setFreqIdx] = useState(0);
  const [currentDb, setCurrentDb] = useState(40);
  const [results, setResults] = useState({ left: {}, right: {} });
  const [phase, setPhase] = useState("idle");
  const [activePulse, setActivePulse] = useState(0);
  const [hearingState, setHearingState] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [failedFreqs, setFailedFreqs] = useState([]);
  const [retryIdx, setRetryIdx] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  const { playPulsed, stop } = useAudio();

  const progress = Math.round(
    ((ear === "left" ? 0 : FREQUENCIES.length) + freqIdx) / (FREQUENCIES.length * 2) * 100
  );

  const doPlay = useCallback((freq, db, earSide) => {
    setPhase("playing"); setHearingState(null); setActivePulse(0);
    playPulsed(freq, db, earSide,
      () => { setPhase("waiting"); setActivePulse(0); },
      n => setActivePulse(n)
    );
  }, [playPulsed]);

  const nextStep = useCallback((curResults, curFailed) => {
    stop(); setPhase("idle"); setHearingState(null); setActivePulse(0);
    if (freqIdx < FREQUENCIES.length - 1) {
      setFreqIdx(i => i + 1); setCurrentDb(40); setScreen("familiarize");
    } else if (ear === "left") {
      setEar("right"); setFreqIdx(0); setCurrentDb(40); setScreen("familiarize");
    } else {
      if (curFailed && curFailed.length > 0) {
        setIsRetrying(true); setRetryIdx(0);
        setEar(curFailed[0].ear); setFreqIdx(curFailed[0].freqIdx); setCurrentDb(40);
        setScreen("review");
      } else {
        setResults(curResults); setScreen("results");
      }
    }
  }, [freqIdx, ear, stop]);

  const handleHeard = useCallback(() => {
    if (phase !== "playing" && phase !== "waiting") return;
    stop(); setActivePulse(0); setHearingState("heard"); setPhase("idle");
    const nr = { ...results, [ear]: { ...results[ear], [FREQUENCIES[freqIdx]]: currentDb } };
    setResults(nr);
    setTimeout(() => {
      if (isRetrying) {
        const nf = failedFreqs.filter((_, i) => i !== retryIdx);
        setFailedFreqs(nf);
        const nextRi = retryIdx + 1;
        if (nextRi < failedFreqs.length) {
          const nx = failedFreqs[nextRi];
          setRetryIdx(nextRi); setEar(nx.ear); setFreqIdx(nx.freqIdx); setCurrentDb(40);
          setHearingState(null); setScreen("familiarize");
        } else { setResults(nr); setScreen("results"); }
      } else { nextStep(nr, failedFreqs); }
    }, 700);
  }, [phase, currentDb, freqIdx, ear, results, stop, isRetrying, failedFreqs, retryIdx, nextStep]);

  const handleNotHeard = useCallback(() => {
    if (phase !== "waiting") return;
    setPhase("idle");
    if (currentDb >= 100) {
      setHearingState("failed");
      const nr = { ...results, [ear]: { ...results[ear], [FREQUENCIES[freqIdx]]: 100 } };
      setResults(nr);
      const nf = isRetrying ? failedFreqs : [...failedFreqs, { ear, freqIdx }];
      setFailedFreqs(nf);
      setTimeout(() => {
        if (isRetrying) {
          const nextRi = retryIdx + 1;
          if (nextRi < failedFreqs.length) {
            const nx = failedFreqs[nextRi];
            setRetryIdx(nextRi); setEar(nx.ear); setFreqIdx(nx.freqIdx); setCurrentDb(40);
            setHearingState(null); setScreen("familiarize");
          } else { setResults(nr); setScreen("results"); }
        } else { nextStep(nr, nf); }
      }, 700);
    } else {
      setHearingState("notHeard");
      setTimeout(() => { setHearingState(null); setCurrentDb(d => Math.min(100, d + 10)); }, 500);
    }
  }, [phase, currentDb, freqIdx, ear, results, failedFreqs, isRetrying, retryIdx, nextStep]);

  const handleExport = useCallback(() => {
    const canvas = exportAudiogram(results, patientName);
    const link = document.createElement("a");
    link.download = "hearing-test-" + new Date().toISOString().slice(0, 10) + ".png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, [results, patientName]);

  const reset = () => {
    stop();
    setScreen("intro"); setEar("left"); setFreqIdx(0); setCurrentDb(40);
    setResults({ left: {}, right: {} }); setPhase("idle"); setActivePulse(0);
    setHearingState(null); setFailedFreqs([]); setRetryIdx(0); setIsRetrying(false);
  };

  const S = {
    wrap: { minHeight: "100vh", background: "#060a12", color: "#e8f4ff", fontFamily: "'Courier New',monospace", direction: "rtl", position: "relative", overflow: "hidden" },
    grid: { position: "fixed", inset: 0, zIndex: 0, backgroundImage: "linear-gradient(rgba(0,180,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,180,255,0.04) 1px,transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" },
    glow: { position: "fixed", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", background: "radial-gradient(ellipse,rgba(0,180,255,0.12) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 },
    inner: { position: "relative", zIndex: 1, maxWidth: 480, margin: "0 auto", padding: "20px 16px" },
    btnPrimary: { background: "linear-gradient(135deg,#0090cc,#00c8ff)", color: "#000", border: "none", borderRadius: 10, padding: "15px", fontSize: 15, fontWeight: 700, fontFamily: "inherit", cursor: "pointer", letterSpacing: 2, width: "100%" },
    btnGreen: { background: "linear-gradient(135deg,#007744,#00cc88)", color: "#000", border: "none", borderRadius: 10, padding: "15px", fontSize: 15, fontWeight: 700, fontFamily: "inherit", cursor: "pointer", letterSpacing: 2, width: "100%" },
    btnBlue: { background: "rgba(0,150,255,0.15)", color: "#00c8ff", border: "1px solid rgba(0,150,255,0.4)", borderRadius: 10, padding: "14px", fontSize: 14, fontFamily: "inherit", cursor: "pointer", letterSpacing: 2, width: "100%" },
    btnRed: { background: "rgba(240,80,30,0.15)", color: "#f08030", border: "1px solid rgba(240,80,30,0.4)", borderRadius: 10, padding: "14px", fontSize: 14, fontFamily: "inherit", cursor: "pointer", letterSpacing: 2, width: "100%" },
    btnGhost: { background: "transparent", color: "#6a9ab8", border: "1px solid rgba(100,150,180,0.3)", borderRadius: 10, padding: "13px", fontFamily: "inherit", fontSize: 13, cursor: "pointer", width: "100%" },
  };

  const EarBadge = () => (
    <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 16 }}>
      {["left", "right"].map(e => (
        <div key={e} style={{ padding: "5px 16px", borderRadius: 20, background: ear === e ? "rgba(0,200,255,0.15)" : "transparent", border: "1px solid " + (ear === e ? "rgba(0,200,255,0.5)" : "rgba(0,180,255,0.1)"), color: ear === e ? "#00c8ff" : "#4a7a9a", fontSize: 12, fontWeight: ear === e ? 700 : 400 }}>
          {e === "left" ? ("\ud83d\udc82 " + T.leftShort) : (T.rightShort + " \ud83d\udc82")}
        </div>
      ))}
    </div>
  );

  const FreqDisplay = () => (
    <div style={{ textAlign: "center", marginBottom: 16 }}>
      <div style={{ fontSize: 11, color: "#4a7a9a", letterSpacing: 3, marginBottom: 4 }}>{T.freq}</div>
      <div style={{ fontSize: 48, fontWeight: 900, color: "#00c8ff", lineHeight: 1 }}>
        {FREQUENCIES[freqIdx] >= 1000 ? (FREQUENCIES[freqIdx] / 1000) + "K" : FREQUENCIES[freqIdx]}
      </div>
      <div style={{ fontSize: 13, color: "#4a7a9a", marginTop: 4 }}>Hz</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 7, marginTop: 12 }}>
        {FREQUENCIES.map((_, i) => (
          <div key={i} style={{ width: i === freqIdx ? 22 : 8, height: 8, borderRadius: 4, background: i <= freqIdx ? "#00c8ff" : "rgba(0,180,255,0.15)", transition: "all 0.3s" }} />
        ))}
      </div>
    </div>
  );

  const DbBar = () => (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 5, marginBottom: 18 }}>
      {Array.from({ length: 11 }, (_, i) => {
        const active = i * 10 <= currentDb;
        return <div key={i} style={{ width: 16, height: active ? 18 + i * 2 : 10, background: active ? "hsl(" + (200 - i * 12) + ",90%," + (60 - i * 3) + "%)" : "rgba(0,180,255,0.1)", borderRadius: 3, transition: "all 0.3s", alignSelf: "flex-end" }} />;
      })}
      <span style={{ fontSize: 11, color: "#4a7a9a", marginRight: 6 }}>{currentDb} dB</span>
    </div>
  );

  const PulseDots = () => (
    <div style={{ display: "flex", justifyContent: "center", gap: 16, minHeight: 75, alignItems: "center", marginBottom: 8 }}>
      {(phase === "playing" || phase === "waiting") && hearingState === null && [1, 2, 3].map(n => {
        const isA = activePulse === n, isDone = phase === "waiting" || activePulse > n;
        return (
          <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: isA ? "rgba(0,200,255,0.25)" : isDone ? "rgba(0,200,255,0.08)" : "rgba(0,180,255,0.05)", border: "2px solid " + (isA ? "#00c8ff" : isDone ? "rgba(0,200,255,0.4)" : "rgba(0,180,255,0.15)"), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: isA ? "0 0 20px rgba(0,200,255,0.5)" : "none", transition: "all 0.1s", transform: isA ? "scale(1.15)" : "scale(1)" }}>
              {isDone && !isA ? "\u2713" : isA ? "\ud83d\udd0a" : "\u25cb"}
            </div>
            <div style={{ fontSize: 10, color: isA ? "#00c8ff" : isDone ? "#4a9a7a" : "#4a7a9a" }}>{n}</div>
          </div>
        );
      })}
      {hearingState === "heard" && <div style={{ color: "#00e5a0", fontSize: 38 }}>{"\u2713"}</div>}
      {hearingState === "notHeard" && <div style={{ color: "#f08030", fontSize: 16 }}>{T.louder}</div>}
      {hearingState === "failed" && <div style={{ color: "#c02020", fontSize: 13, textAlign: "center", lineHeight: 1.6 }}>{T.failed}</div>}
      {phase === "idle" && hearingState === null && <p style={{ color: "#4a7a9a", fontSize: 13, margin: 0 }}>{T.play}</p>}
    </div>
  );

  const TestButtons = ({ onPlay }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {phase === "idle" && hearingState === null && <button onClick={onPlay} style={S.btnPrimary}>{T.play}</button>}
      {(phase === "playing" || phase === "waiting") && (
        <React.Fragment>
          <button onClick={handleHeard} style={S.btnGreen}>{T.heard}</button>
          {phase === "waiting" && (
            <React.Fragment>
              <button onClick={onPlay} style={S.btnBlue}>{T.playAgain}</button>
              <button onClick={handleNotHeard} style={S.btnRed}>{T.notHeard}</button>
            </React.Fragment>
          )}
        </React.Fragment>
      )}
    </div>
  );

  return (
    <div style={S.wrap}>
      <div style={S.grid} />
      <div style={S.glow} />
      <div style={S.inner}>

        {screen === "intro" && (
          <div style={{ textAlign: "center", paddingTop: 36 }}>
            <div style={{ fontSize: 60, marginBottom: 12 }}>{"\ud83c\udfa7"}</div>
            <h1 style={{ fontSize: 24, fontWeight: 900, letterSpacing: 4, color: "#00c8ff", textTransform: "uppercase", marginBottom: 6 }}>{T.appTitle}</h1>
            <p style={{ color: "#6a9ab8", fontSize: 12, marginBottom: 22, lineHeight: 1.8 }}>Audiometry Screening Test v2.0</p>
            <div style={{ marginBottom: 16 }}>
              <input value={patientName} onChange={e => setPatientName(e.target.value)} placeholder={T.patientPlaceholder} style={{ width: "100%", background: "rgba(0,180,255,0.06)", border: "1px solid rgba(0,180,255,0.25)", borderRadius: 8, padding: "11px 13px", color: "#e8f4ff", fontFamily: "inherit", fontSize: 14, boxSizing: "border-box", textAlign: "right" }} />
            </div>
            <div style={{ background: "rgba(0,180,255,0.06)", border: "1px solid rgba(0,180,255,0.2)", borderRadius: 12, padding: "15px 16px", marginBottom: 14, textAlign: "right" }}>
              <p style={{ fontSize: 13, lineHeight: 2, color: "#a0c8e0", margin: 0 }}>
                {T.connectEarphones}<br />
                {T.introLine2}<br />
                {T.introLine3}<br />
                {T.introLine4}<br />
                {T.introLine5}
              </p>
            </div>
            <div style={{ background: "rgba(255,200,0,0.08)", border: "1px solid rgba(255,200,0,0.2)", borderRadius: 8, padding: "9px 13px", marginBottom: 20, fontSize: 12, color: "#f0c040", textAlign: "right" }}>
              {T.warning}
            </div>
            <button onClick={() => setScreen("familiarize")} style={S.btnPrimary}>{T.startTest}</button>
          </div>
        )}

        {screen === "familiarize" && (
          <div>
            <EarBadge />
            <FreqDisplay />
            <div style={{ background: "rgba(0,200,100,0.08)", border: "1px solid rgba(0,200,100,0.25)", borderRadius: 12, padding: "13px 15px", marginBottom: 16, textAlign: "right" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#00e5a0", marginBottom: 5 }}>
                {"\ud83c\udfb5 " + T.famTitle}
              </div>
              <p style={{ fontSize: 12, color: "#a0c8e0", margin: 0, lineHeight: 1.8 }}>{T.famDesc}</p>
            </div>
            <PulseDots />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 6 }}>
              <button onClick={() => doPlay(FREQUENCIES[freqIdx], 100, ear)} style={S.btnBlue}>
                {phase === "playing" ? ("\ud83d\udd0a " + T.playing.slice(2)) : T.playDemo}
              </button>
              <button onClick={() => { stop(); setPhase("idle"); setHearingState(null); setCurrentDb(40); setScreen("test"); }} disabled={phase === "playing"} style={{ ...S.btnPrimary, opacity: phase === "playing" ? 0.4 : 1 }}>
                {T.ready}
              </button>
            </div>
          </div>
        )}

        {screen === "test" && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#4a7a9a", marginBottom: 5 }}>
                <span>{T.progress}</span><span>{progress}%</span>
              </div>
              <div style={{ height: 4, background: "rgba(0,180,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: progress + "%", background: "linear-gradient(90deg,#0070aa,#00c8ff)", borderRadius: 4, transition: "width 0.5s" }} />
              </div>
            </div>
            <EarBadge />
            <FreqDisplay />
            <DbBar />
            <PulseDots />
            {phase === "waiting" && hearingState === null && (
              <div style={{ textAlign: "center", fontSize: 13, color: "#f0c040", marginBottom: 8 }}>{T.didYouHear}</div>
            )}
            <TestButtons onPlay={() => doPlay(FREQUENCIES[freqIdx], currentDb, ear)} />
          </div>
        )}

        {screen === "review" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 6 }}>{"\ud83d\udd04"}</div>
              <h2 style={{ color: "#f0c040", letterSpacing: 2, margin: 0, fontSize: 16 }}>{T.retryTitle}</h2>
              <p style={{ color: "#6a9ab8", fontSize: 12, marginTop: 4 }}>{(retryIdx + 1) + " " + T.ofTotal + " " + failedFreqs.length}</p>
            </div>
            <EarBadge />
            <FreqDisplay />
            <div style={{ background: "rgba(255,180,0,0.08)", border: "1px solid rgba(255,180,0,0.25)", borderRadius: 10, padding: "10px 14px", marginBottom: 13, fontSize: 12, color: "#f0c040", textAlign: "right" }}>
              {"\ud83c\udfb5 " + T.retryNote}
            </div>
            <PulseDots />
            {phase === "waiting" && hearingState === null && (
              <div style={{ textAlign: "center", fontSize: 13, color: "#f0c040", marginBottom: 8 }}>{T.didYouHear}</div>
            )}
            <DbBar />
            <TestButtons onPlay={() => doPlay(FREQUENCIES[freqIdx], currentDb, ear)} />
          </div>
        )}

        {screen === "results" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 36, marginBottom: 6 }}>{"\ud83d\udcca"}</div>
              <h2 style={{ color: "#00c8ff", letterSpacing: 3, margin: 0, fontSize: 19 }}>{T.resultsTitle}</h2>
              {patientName && <p style={{ color: "#6a9ab8", fontSize: 13, marginTop: 4 }}>{patientName}</p>}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11, marginBottom: 16 }}>
              {[{ label: T.leftEar, key: "left" }, { label: T.rightEar, key: "right" }].map(({ label, key }) => {
                const avg = getAvg(results[key]);
                const zone = avg != null ? getZone(avg) : null;
                return (
                  <div key={key} style={{ background: "rgba(0,180,255,0.06)", border: "1px solid " + (zone ? zone.color + "55" : "rgba(0,180,255,0.15)"), borderRadius: 12, padding: "13px 9px", textAlign: "center" }}>
                    <div style={{ fontSize: 11, color: "#4a7a9a", marginBottom: 5 }}>{label}</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: zone ? zone.color : "#666" }}>{avg != null ? avg : "---"}</div>
                    <div style={{ fontSize: 10, color: "#4a7a9a", marginBottom: 3 }}>{T.dbHl}</div>
                    <div style={{ fontSize: 11, color: zone ? zone.color : "#666", fontWeight: 700 }}>{zone ? zone.label : "---"}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ background: "rgba(0,180,255,0.04)", border: "1px solid rgba(0,180,255,0.12)", borderRadius: 12, padding: "13px", marginBottom: 13 }}>
              <div style={{ fontSize: 11, color: "#4a7a9a", letterSpacing: 2, marginBottom: 8, textAlign: "center" }}>{T.audiogram}</div>
              <svg viewBox="0 0 300 185" style={{ width: "100%", height: "auto" }}>
                {[[0,25,"#00e5a015"],[25,40,"#f0c04010"],[40,55,"#f0803010"],[55,70,"#e0502010"],[70,90,"#c0202010"],[90,110,"#80000015"]].map(([a,b,cl],i) => (
                  <rect key={i} x="35" y={10 + (a / 110) * 160} width="255" height={(b - a) / 110 * 160} fill={cl} />
                ))}
                {[0, 20, 40, 60, 80, 100].map(db => (
                  <line key={db} x1="35" y1={10 + (db / 110) * 160} x2="290" y2={10 + (db / 110) * 160} stroke="rgba(0,180,255,0.08)" strokeWidth="0.5" />
                ))}
                {FREQUENCIES.map((_, fi) => (
                  <line key={fi} x1={35 + fi * 51} y1="10" x2={35 + fi * 51} y2="170" stroke="rgba(0,180,255,0.08)" strokeWidth="0.5" />
                ))}
                {[0, 25, 50, 75, 100].map(db => (
                  <text key={db} x="31" y={13 + (db / 110) * 160} fontSize="7" fill="#4a7a9a" textAnchor="end">{db}</text>
                ))}
                {FREQ_SHORT.map((f, i) => (
                  <text key={f} x={35 + i * 51} y="183" fontSize="7" fill="#4a7a9a" textAnchor="middle">{f}</text>
                ))}
                {["left", "right"].map(side => {
                  const color = side === "left" ? "#00c8ff" : "#ff6699";
                  const pts = FREQUENCIES.map((f, fi) => {
                    const db = results[side][f];
                    if (db == null) return null;
                    return [35 + fi * 51, 10 + (db / 110) * 160];
                  }).filter(Boolean);
                  if (!pts.length) return null;
                  return (
                    <g key={side}>
                      {pts.length > 1 && (
                        <polyline points={pts.map(p => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth="1.5" strokeDasharray={side === "right" ? "4,3" : "none"} opacity="0.9" />
                      )}
                      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill={color} opacity="0.9" />)}
                    </g>
                  );
                })}
              </svg>
              <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 5 }}>
                {[{ color: "#00c8ff", label: T.leftShort }, { color: "#ff6699", label: T.rightShort, dash: true }].map(l => (
                  <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
                    <svg width="20" height="8">
                      <line x1="0" y1="4" x2="20" y2="4" stroke={l.color} strokeWidth="2" strokeDasharray={l.dash ? "4,2" : "none"} />
                    </svg>
                    <span style={{ color: "#6a9ab8" }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(0,180,255,0.1)", borderRadius: 10, padding: "9px 11px", marginBottom: 13, overflowX: "auto" }}>
              <div style={{ fontSize: 10, color: "#4a7a9a", marginBottom: 6, letterSpacing: 2 }}>{T.resultsByFreq}</div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr>
                    <th style={{ color: "#4a7a9a", padding: "3px 4px", textAlign: "right" }}>{T.freq.split(" ")[0]}</th>
                    {FREQ_SHORT.map(f => <th key={f} style={{ color: "#4a7a9a", padding: "3px 4px", textAlign: "center" }}>{f}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {["left", "right"].map(side => (
                    <tr key={side}>
                      <td style={{ color: side === "left" ? "#00c8ff" : "#ff6699", padding: "3px 4px", fontWeight: 700 }}>
                        {side === "left" ? T.leftShort : T.rightShort}
                      </td>
                      {FREQUENCIES.map(f => {
                        const db = results[side][f];
                        const zone = db != null ? getZone(db) : null;
                        return (
                          <td key={f} style={{ textAlign: "center", padding: "3px 4px", color: zone ? zone.color : "#666", fontWeight: 600 }}>
                            {db != null ? db : "---"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(0,180,255,0.08)", borderRadius: 8, padding: "8px 11px", marginBottom: 13 }}>
              <div style={{ fontSize: 10, color: "#4a7a9a", marginBottom: 5, letterSpacing: 2 }}>{T.scale}</div>
              {HEARING_ZONES.map(z => (
                <div key={z.labelEn} style={{ display: "flex", justifyContent: "space-between", padding: "2px 0", fontSize: 11 }}>
                  <span style={{ color: z.color }}>{"\u25a0 " + z.label}</span>
                  <span style={{ color: "#4a7a9a" }}>{z.max === 25 ? "0-25" : z.max === 40 ? "26-40" : z.max === 55 ? "41-55" : z.max === 70 ? "56-70" : z.max === 90 ? "71-90" : "91+"} dB</span>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(255,200,0,0.07)", border: "1px solid rgba(255,200,0,0.2)", borderRadius: 8, padding: "9px 12px", marginBottom: 13, fontSize: 11, color: "#c0a030" }}>
              {T.warning}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button onClick={handleExport} style={{ ...S.btnPrimary, background: "linear-gradient(135deg,#1a4a8a,#0090cc)" }}>
                {T.downloadReport}
              </button>
              <button onClick={reset} style={S.btnGhost}>{T.newTest}</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}