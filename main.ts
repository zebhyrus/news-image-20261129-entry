// THE WORLD — Sunday 29 November 2026. Entry for news-image-20261129.
// Node 22, standard library only. Reads the story data from stories.ts and
// the NASA Blue Marble asset shipped in this repository, draws one 1024x1024
// SVG newspaper, and writes entry.svg plus the validated entry.png into the
// directory named by MAKEFUN_OUTPUT_DIR. It runs no child process, opens no
// browser, writes nothing into the repository, and uses no network.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import {
  BRIEFS,
  ILLUSTRATED,
  LEADS,
  LEFT_OUT,
  NOT_YET,
  NUMBERS,
  REGIONS,
  REGION_COLORS,
  STATUS_COLORS,
  TIMELINE,
} from "./stories.ts";
import type { Status, Story } from "./stories.ts";

const W = 1024;
const H = 1024;
const MX = 14;
const CW = W - MX * 2;
const IVORY = "#f7f1e3";
const INK = "#1a1a1a";
const RED = "#b91c1c";
const RULE = "#8a7d5f";
const SERIF = "Noto Serif, DejaVu Serif, serif";
const SANS = "DejaVu Sans, sans-serif";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function charW(ch: string, fs: number): number {
  if ("ilj.,:;|'! ".includes(ch)) return fs * 0.3;
  if ("mwMW".includes(ch)) return fs * 0.82;
  if (ch === "—" || ch === "–") return fs * 0.9;
  if (ch >= "0" && ch <= "9") return fs * 0.55;
  if (ch >= "A" && ch <= "Z") return fs * 0.62;
  return fs * 0.5;
}

function estWidth(s: string, fs: number): number {
  let w = 0;
  for (const ch of s) w += charW(ch, fs);
  return w;
}

// Greedy word wrap by estimated width. Never returns more than maxLines;
// the last line gains an ellipsis when text was cut.
function wrapText(s: string, fs: number, maxW: number, maxLines: number): string[] {
  const words = s.split(" ");
  const lines: string[] = [];
  let cur = "";
  let cut = false;
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (estWidth(t, fs) <= maxW || !cur) {
      cur = t;
    } else {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines) {
        cut = true;
        break;
      }
    }
  }
  if (!cut && cur) lines.push(cur);
  if (lines.length > maxLines) lines.length = maxLines;
  if (cut && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] = last.length > 3 ? last.slice(0, -3) + "…" : last + "…";
  }
  return lines;
}

function textBlock(
  x: number,
  y: number,
  lines: string[],
  fs: number,
  lead: number,
  fill = INK,
  family = SERIF,
  weight = "normal",
  style = "",
): string {
  if (lines.length === 0) return "";
  const spans = lines
    .map(
      (ln, i) =>
        `<tspan x="${x}" dy="${i === 0 ? 0 : lead}"${i === 0 ? "" : ""}>${esc(ln)}</tspan>`,
    )
    .join("");
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${fs}" font-weight="${weight}" font-style="${style}" fill="${fill}">${spans}</text>`;
}

function statusChip(x: number, y: number, status: Status, fs = 8): string {
  const color = STATUS_COLORS[status];
  const w = estWidth(status, fs) + 10;
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="13" rx="3" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + 9.5}" font-family="${SANS}" font-size="${fs}" font-weight="bold" fill="#ffffff" text-anchor="middle">${status}</text>`
  );
}

function chipW(label: string, fs: number): number {
  return estWidth(label, fs) + 10;
}

function rule(x: number, y: number, w: number, sw = 1): string {
  return `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${RULE}" stroke-width="${sw}"/>`;
}

// ---------------------------------------------------------------- scenes
// Each scene draws one specific, recognisable picture for its story inside
// the box (x, y, w, h). All art is flat vector, drawn from the research
// scene notes. A clip keeps every shape inside its box.

function scene(id: number, x: number, y: number, w: number, h: number): string {
  const clip = `clip-scene-${id}-${x}-${y}`;
  let inner = "";
  const sky = (c: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const person = (px: number, py: number, s: number, shirt: string) =>
    `<circle cx="${px}" cy="${py}" r="${3.4 * s}" fill="#e8b98a"/><rect x="${px - 3.4 * s}" y="${py + 3 * s}" width="${6.8 * s}" height="${9 * s}" rx="2" fill="${shirt}"/>`;
  switch (id) {
    case 1: {
      // Spanish polling station at dawn: school hall, queue, ballot box.
      inner =
        sky("#f6d9a0") +
        `<circle cx="${x + w * 0.3}" cy="${y + h * 0.16}" r="${h * 0.11}" fill="#ffdf6b"/>` +
        `<rect x="${x}" y="${y + h * 0.55}" width="${w}" height="${h * 0.45}" fill="#d9c39a"/>` +
        `<line x1="${x + w * 0.47}" y1="${y + h * 0.62}" x2="${x + w * 0.47}" y2="${y + h * 0.4}" stroke="#5b3a1e" stroke-width="2.4"/><path d="M ${x + w * 0.47} ${y + h * 0.4} q ${-w * 0.09} ${-h * 0.1} ${-w * 0.13} ${h * 0.01} q ${w * 0.09} ${-h * 0.01} ${w * 0.13} ${h * 0.05} q ${w * 0.02} ${-h * 0.09} ${w * 0.1} ${-h * 0.07} q ${-w * 0.02} ${h * 0.09} ${-w * 0.1} ${h * 0.11} Z" fill="#1b7a3d"/>` +
        `<rect x="${x + w * 0.52}" y="${y + h * 0.1}" width="${w * 0.42}" height="${h * 0.6}" fill="#f3e6c8" stroke="#7a5c2e" stroke-width="1"/>` +
        `<path d="M ${x + w * 0.52} ${y + h * 0.1} L ${x + w * 0.73} ${y - h * 0.02} L ${x + w * 0.94} ${y + h * 0.1} Z" fill="#a33b2e"/>` +
        `<rect x="${x + w * 0.68}" y="${y + h * 0.42}" width="${w * 0.1}" height="${h * 0.28}" fill="#5b3a1e"/>` +
        person(x + w * 0.08, y + h * 0.5, 1.6, "#1d4ed8") +
        person(x + w * 0.2, y + h * 0.54, 1.6, "#b91c1c") +
        person(x + w * 0.32, y + h * 0.58, 1.6, "#15803d") +
        person(x + w * 0.43, y + h * 0.62, 1.6, "#b45309") +
        `<rect x="${x + w * 0.76}" y="${y + h * 0.6}" width="${w * 0.18}" height="${h * 0.28}" fill="#ffffff" stroke="#7a5c2e"/>` +
        `<rect x="${x + w * 0.76}" y="${y + h * 0.6}" width="${w * 0.18}" height="${h * 0.08}" fill="#c8102e"/>` +
        `<rect x="${x + w * 0.76}" y="${y + h * 0.68}" width="${w * 0.18}" height="${h * 0.08}" fill="#f2c200"/>` +
        `<rect x="${x + w * 0.04}" y="${y + h * 0.08}" width="${w * 0.24}" height="${h * 0.24}" fill="#ffffff" stroke="#7a5c2e"/><text x="${x + w * 0.16}" y="${y + h * 0.24}" font-family="${SANS}" font-size="${Math.max(8, h * 0.13)}" font-weight="bold" fill="#b91c1c" text-anchor="middle">VOTA</text>`;
      break;
    }
    case 2: {
      // OPEC+ ministerial table: wood panels, flags, microphones, papers.
      inner =
        sky("#8a5a33") +
        `<rect x="${x}" y="${y}" width="${w}" height="${h * 0.3}" fill="#6b4423"/>` +
        [0.08, 0.24, 0.4, 0.56, 0.72, 0.86]
          .map(
            (fx, i) =>
              `<rect x="${x + w * fx}" y="${y + h * 0.08}" width="${w * 0.09}" height="${h * 0.2}" fill="${["#1b7a3d", "#ffffff", "#b91c1c", "#1d4ed8", "#f2c200", "#0f766e"][i]}" stroke="#3d2a12"/>`,
          )
          .join("") +
        `<rect x="${x + w * 0.04}" y="${y + h * 0.55}" width="${w * 0.92}" height="${h * 0.3}" rx="3" fill="#4a2f16"/>` +
        `<rect x="${x + w * 0.1}" y="${y + h * 0.5}" width="${w * 0.16}" height="${h * 0.1}" fill="#ffffff" transform="rotate(-4 ${x + w * 0.18} ${y + h * 0.55})"/>` +
        `<rect x="${x + w * 0.68}" y="${y + h * 0.5}" width="${w * 0.16}" height="${h * 0.1}" fill="#ffffff" transform="rotate(3 ${x + w * 0.76} ${y + h * 0.55})"/>` +
        `<line x1="${x + w * 0.42}" y1="${y + h * 0.55}" x2="${x + w * 0.42}" y2="${y + h * 0.38}" stroke="#222" stroke-width="1.4"/><circle cx="${x + w * 0.42}" cy="${y + h * 0.36}" r="${h * 0.05}" fill="#222"/>` +
        `<line x1="${x + w * 0.58}" y1="${y + h * 0.55}" x2="${x + w * 0.58}" y2="${y + h * 0.38}" stroke="#222" stroke-width="1.4"/><circle cx="${x + w * 0.58}" cy="${y + h * 0.36}" r="${h * 0.05}" fill="#222"/>` +
        person(x + w * 0.5, y + h * 0.42, 1.1, "#2b2b2b");
      break;
    }
    case 3: {
      // Bondi Beach ceremony: surf, sand, medal, Australian flags.
      inner =
        sky("#bfe3f0") +
        `<rect x="${x}" y="${y + h * 0.45}" width="${w}" height="${h * 0.3}" fill="#2e7fa8"/>` +
        `<path d="M ${x} ${y + h * 0.55} q ${w * 0.12} ${-h * 0.08} ${w * 0.25} 0 t ${w * 0.25} 0 t ${w * 0.25} 0 t ${w * 0.25} 0" stroke="#ffffff" stroke-width="1.6" fill="none"/>` +
        `<rect x="${x}" y="${y + h * 0.75}" width="${w}" height="${h * 0.25}" fill="#e8d5a3"/>` +
        `<rect x="${x + w * 0.06}" y="${y + h * 0.08}" width="${w * 0.1}" height="${h * 0.3}" fill="#1d4ed8"/><circle cx="${x + w * 0.08}" cy="${y + h * 0.14}" r="1.6" fill="#fff"/><circle cx="${x + w * 0.12}" cy="${y + h * 0.2}" r="1.6" fill="#fff"/>` +
        `<rect x="${x + w * 0.84}" y="${y + h * 0.08}" width="${w * 0.1}" height="${h * 0.3}" fill="#1d4ed8"/><circle cx="${x + w * 0.88}" cy="${y + h * 0.14}" r="1.6" fill="#fff"/>` +
        person(x + w * 0.5, y + h * 0.6, 1.5, "#22303c") +
        `<circle cx="${x + w * 0.5}" cy="${y + h * 0.72}" r="${h * 0.09}" fill="#f2c200" stroke="#8a6d00" stroke-width="1"/><text x="${x + w * 0.5}" y="${y + h * 0.75}" font-family="${SANS}" font-size="${h * 0.09}" font-weight="bold" fill="#8a6d00" text-anchor="middle">V</text>`;
      break;
    }
    case 4: {
      // Philippine Coast Guard aircraft over the grey research vessel.
      inner =
        sky("#cfe0e8") +
        `<rect x="${x}" y="${y + h * 0.55}" width="${w}" height="${h * 0.45}" fill="#7fa8b8"/>` +
        `<path d="M ${x} ${y + h * 0.62} q ${w * 0.15} ${-h * 0.06} ${w * 0.3} 0 t ${w * 0.3} 0 t ${w * 0.3} 0" stroke="#ffffff" stroke-width="1.4" fill="none"/>` +
        `<rect x="${x + w * 0.18}" y="${y + h * 0.62}" width="${w * 0.64}" height="${h * 0.16}" rx="3" fill="#5b6b74"/>` +
        `<rect x="${x + w * 0.3}" y="${y + h * 0.5}" width="${w * 0.2}" height="${h * 0.13}" fill="#7d8b93"/>` +
        `<rect x="${x + w * 0.52}" y="${y + h * 0.42}" width="${w * 0.03}" height="${h * 0.22}" fill="#3d4a52"/><circle cx="${x + w * 0.535}" cy="${y + h * 0.4}" r="2" fill="#c8102e"/>` +
        `<ellipse cx="${x + w * 0.5}" cy="${y + h * 0.24}" rx="${w * 0.3}" ry="${h * 0.07}" fill="#ffffff" stroke="#33505e"/>` +
        `<path d="M ${x + w * 0.5} ${y + h * 0.17} L ${x + w * 0.62} ${y + h * 0.05} L ${x + w * 0.66} ${y + h * 0.17} Z" fill="#c8102e"/>` +
        `<path d="M ${x + w * 0.24} ${y + h * 0.22} q ${w * 0.05} ${-h * 0.06} ${w * 0.1} 0" stroke="#33505e" stroke-width="1.2" fill="none"/>`;
      break;
    }
    case 5: {
      // Taipei city hall at night, results screen, Beijing podium.
      inner =
        sky("#1f2a44") +
        `<circle cx="${x + w * 0.82}" cy="${y + h * 0.2}" r="${h * 0.12}" fill="#f2e6b8"/>` +
        `<rect x="${x + w * 0.06}" y="${y + h * 0.35}" width="${w * 0.4}" height="${h * 0.5}" fill="#2c3a5e"/>` +
        [0.12, 0.2, 0.28, 0.36].map((fx) => `<rect x="${x + w * fx}" y="${y + h * 0.42}" width="${w * 0.04}" height="${h * 0.08}" fill="#ffd76a"/>`).join("") +
        `<rect x="${x + w * 0.52}" y="${y + h * 0.3}" width="${w * 0.42}" height="${h * 0.42}" fill="#0e1526" stroke="#ffd76a"/>` +
        `<rect x="${x + w * 0.56}" y="${y + h * 0.58}" width="${w * 0.14}" height="${h * 0.1}" fill="#1d4ed8"/><rect x="${x + w * 0.72}" y="${y + h * 0.5}" width="${w * 0.14}" height="${h * 0.18}" fill="#b91c1c"/>` +
        `<rect x="${x + w * 0.56}" y="${y + h * 0.4}" width="${w * 0.34}" height="${h * 0.07}" fill="#ffffff"/><text x="${x + w * 0.73}" y="${y + h * 0.46}" font-family="${SANS}" font-size="${h * 0.07}" font-weight="bold" fill="#b91c1c" text-anchor="middle">TAIPEI</text>` +
        `<rect x="${x + w * 0.06}" y="${y + h * 0.86}" width="${w * 0.88}" height="${h * 0.08}" fill="#b91c1c"/>`;
      break;
    }
    case 6: {
      // Victorian Parliament steps, colonnade, premier-elect, press.
      inner =
        sky("#dfe9f2") +
        `<rect x="${x + w * 0.1}" y="${y + h * 0.15}" width="${w * 0.8}" height="${h * 0.4}" fill="#e8e0c8" stroke="#8a7d5f"/>` +
        [0.16, 0.32, 0.48, 0.64, 0.8].map((fx) => `<rect x="${x + w * fx}" y="${y + h * 0.2}" width="${w * 0.05}" height="${h * 0.35}" fill="#c9bfa0" stroke="#8a7d5f"/>`).join("") +
        `<rect x="${x}" y="${y + h * 0.55}" width="${w}" height="${h * 0.09}" fill="#b8ab8a"/><rect x="${x}" y="${y + h * 0.64}" width="${w}" height="${h * 0.09}" fill="#a89a7c"/><rect x="${x}" y="${y + h * 0.73}" width="${w}" height="${h * 0.09}" fill="#97886c"/>` +
        person(x + w * 0.5, y + h * 0.42, 1.2, "#1d4ed8") +
        person(x + w * 0.62, y + h * 0.48, 1, "#22303c") +
        `<rect x="${x + w * 0.12}" y="${y + h * 0.72}" width="${w * 0.12}" height="${h * 0.12}" fill="#222"/><circle cx="${x + w * 0.18}" cy="${y + h * 0.7}" r="${h * 0.05}" fill="#444"/>` +
        `<rect x="${x + w * 0.76}" y="${y + h * 0.72}" width="${w * 0.12}" height="${h * 0.12}" fill="#222"/><circle cx="${x + w * 0.82}" cy="${y + h * 0.7}" r="${h * 0.05}" fill="#444"/>`;
      break;
    }
    case 7: {
      // Night over Moscow: tracers, explosion glow, moon, drone, blocks.
      inner =
        sky("#141c33") +
        `<circle cx="${x + w * 0.78}" cy="${y + h * 0.2}" r="${h * 0.13}" fill="#f2e6b8"/>` +
        `<circle cx="${x + w * 0.3}" cy="${y + h * 0.3}" r="${h * 0.16}" fill="#ff9a3c" opacity="0.85"/><circle cx="${x + w * 0.3}" cy="${y + h * 0.3}" r="${h * 0.08}" fill="#ffd76a"/>` +
        `<line x1="${x + w * 0.1}" y1="${y + h * 0.85}" x2="${x + w * 0.22}" y2="${y + h * 0.35}" stroke="#ff9a3c" stroke-width="1.6"/><line x1="${x + w * 0.55}" y1="${y + h * 0.85}" x2="${x + w * 0.62}" y2="${y + h * 0.45}" stroke="#ff9a3c" stroke-width="1.6"/><line x1="${x + w * 0.85}" y1="${y + h * 0.85}" x2="${x + w * 0.8}" y2="${y + h * 0.5}" stroke="#ffd76a" stroke-width="1.4"/>` +
        `<rect x="${x + w * 0.05}" y="${y + h * 0.62}" width="${w * 0.2}" height="${h * 0.38}" fill="#0b1020"/><rect x="${x + w * 0.3}" y="${y + h * 0.7}" width="${w * 0.18}" height="${h * 0.3}" fill="#0b1020"/><rect x="${x + w * 0.55}" y="${y + h * 0.66}" width="${w * 0.22}" height="${h * 0.34}" fill="#0b1020"/><rect x="${x + w * 0.82}" y="${y + h * 0.58}" width="${w * 0.16}" height="${h * 0.42}" fill="#0b1020"/>` +
        [0.1, 0.17, 0.36, 0.6, 0.66, 0.87].map((fx) => `<rect x="${x + w * fx}" y="${y + h * 0.72}" width="${w * 0.03}" height="${h * 0.06}" fill="#ffd76a"/>`).join("") +
        `<path d="M ${x + w * 0.5} ${y + h * 0.14} l ${w * 0.06} ${h * 0.03} l ${w * 0.02} ${-h * 0.03} l ${w * 0.02} ${h * 0.03} l ${w * 0.06} ${-h * 0.03} l ${-w * 0.05} ${h * 0.05} l ${w * 0.03} ${h * 0.04} l ${-w * 0.04} ${-h * 0.02} l ${-w * 0.04} ${h * 0.03} l ${w * 0.01} ${-h * 0.05} Z" fill="#05070f"/>`;
      break;
    }
    case 8: {
      // Flooded polling station in coastal Ecuador.
      inner =
        sky("#cfe0e8") +
        `<rect x="${x}" y="${y + h * 0.5}" width="${w}" height="${h * 0.5}" fill="#8a6a3f"/>` +
        `<path d="M ${x} ${y + h * 0.58} q ${w * 0.15} ${-h * 0.05} ${w * 0.3} 0 t ${w * 0.3} 0 t ${w * 0.3} 0" stroke="#d9c39a" stroke-width="1.4" fill="none"/>` +
        `<path d="M ${x} ${y + h * 0.72} q ${w * 0.15} ${-h * 0.05} ${w * 0.3} 0 t ${w * 0.3} 0 t ${w * 0.3} 0" stroke="#d9c39a" stroke-width="1.4" fill="none"/>` +
        `<rect x="${x + w * 0.3}" y="${y + h * 0.42}" width="${w * 0.4}" height="${h * 0.12}" fill="#6b4423"/>` +
        `<rect x="${x + w * 0.3}" y="${y + h * 0.54}" width="${w * 0.04}" height="${h * 0.3}" fill="#4a2f16"/><rect x="${x + w * 0.66}" y="${y + h * 0.54}" width="${w * 0.04}" height="${h * 0.3}" fill="#4a2f16"/>` +
        `<rect x="${x + w * 0.42}" y="${y + h * 0.24}" width="${w * 0.16}" height="${h * 0.18}" fill="#ffffff" stroke="#7a5c2e"/><rect x="${x + w * 0.42}" y="${y + h * 0.24}" width="${w * 0.16}" height="${h * 0.05}" fill="#c8102e"/>` +
        `<rect x="${x + w * 0.08}" y="${y + h * 0.3}" width="${w * 0.1}" height="${h * 0.16}" fill="#ffffff" stroke="#333" transform="rotate(-12 ${x + w * 0.13} ${y + h * 0.38})"/>` +
        person(x + w * 0.85, y + h * 0.55, 1.1, "#15803d") +
        person(x + w * 0.16, y + h * 0.62, 1, "#b45309");
      break;
    }
    case 9: {
      // Davis Cup final in Bologna: court, net, Alcaraz serve, trophy.
      inner =
        sky("#dfe9f2") +
        `<rect x="${x}" y="${y + h * 0.35}" width="${w}" height="${h * 0.65}" fill="#2f7a4d"/>` +
        `<rect x="${x + w * 0.08}" y="${y + h * 0.42}" width="${w * 0.84}" height="${h * 0.5}" fill="#3b8a5c" stroke="#ffffff" stroke-width="1.2"/>` +
        `<line x1="${x + w * 0.5}" y1="${y + h * 0.42}" x2="${x + w * 0.5}" y2="${y + h * 0.92}" stroke="#ffffff" stroke-width="1.2"/>` +
        `<line x1="${x + w * 0.08}" y1="${y + h * 0.55}" x2="${x + w * 0.92}" y2="${y + h * 0.55}" stroke="#222" stroke-width="1.6"/>` +
        [0.06, 0.2, 0.34, 0.48, 0.62, 0.76, 0.9].map((fx) => `<rect x="${x + w * fx}" y="${y + h * 0.06}" width="${w * 0.07}" height="${h * 0.12}" fill="${["#1b7a3d", "#ffffff", "#b91c1c", "#1d4ed8", "#f2c200", "#1b7a3d", "#ffffff"][Math.round(fx * 100) % 7]}" stroke="#888"/>`).join("") +
        person(x + w * 0.3, y + h * 0.55, 1.2, "#b91c1c") +
        `<line x1="${x + w * 0.3}" y1="${y + h * 0.5}" x2="${x + w * 0.42}" y2="${y + h * 0.28}" stroke="#e8b98a" stroke-width="2"/><ellipse cx="${x + w * 0.45}" cy="${y + h * 0.24}" rx="${w * 0.05}" ry="${h * 0.08}" fill="none" stroke="#f2c200" stroke-width="1.6" transform="rotate(25 ${x + w * 0.45} ${y + h * 0.24})"/>` +
        `<circle cx="${x + w * 0.72}" cy="${y + h * 0.2}" r="${h * 0.05}" fill="#d9f99d"/>` +
        `<path d="M ${x + w * 0.82} ${y + h * 0.78} h ${w * 0.1} l ${-w * 0.015} ${h * 0.08} h ${-w * 0.07} Z" fill="#f2c200" stroke="#8a6d00"/>`;
      break;
    }
    case 10: {
      // Falcon 9 lifting off from Cape Canaveral at dusk, Cygnus aboard.
      inner =
        sky("#e8a56b") +
        `<rect x="${x}" y="${y + h * 0.72}" width="${w}" height="${h * 0.28}" fill="#2e7fa8"/>` +
        `<rect x="${x + w * 0.08}" y="${y + h * 0.62}" width="${w * 0.1}" height="${h * 0.3}" fill="#5b6b74"/><rect x="${x + w * 0.82}" y="${y + h * 0.62}" width="${w * 0.1}" height="${h * 0.3}" fill="#5b6b74"/>` +
        `<rect x="${x + w * 0.44}" y="${y + h * 0.12}" width="${w * 0.12}" height="${h * 0.55}" rx="2" fill="#ffffff" stroke="#888"/>` +
        `<path d="M ${x + w * 0.44} ${y + h * 0.12} Q ${x + w * 0.5} ${y - h * 0.06} ${x + w * 0.56} ${y + h * 0.12} Z" fill="#c8102e"/>` +
        `<rect x="${x + w * 0.44}" y="${y + h * 0.3}" width="${w * 0.12}" height="${h * 0.05}" fill="#1a1a1a"/><text x="${x + w * 0.5}" y="${y + h * 0.345}" font-family="${SANS}" font-size="${h * 0.045}" fill="#ffffff" text-anchor="middle">SPACEX</text>` +
        `<path d="M ${x + w * 0.46} ${y + h * 0.67} L ${x + w * 0.5} ${y + h * 0.92} L ${x + w * 0.54} ${y + h * 0.67} Z" fill="#ff9a3c"/><path d="M ${x + w * 0.475} ${y + h * 0.67} L ${x + w * 0.5} ${y + h * 0.84} L ${x + w * 0.525} ${y + h * 0.67} Z" fill="#ffd76a"/>` +
        `<circle cx="${x + w * 0.5}" cy="${y + h * 0.95}" r="${h * 0.05}" fill="#ffffff" opacity="0.7"/>`;
      break;
    }
    case 11: {
      // Packed US airport departures hall, board, security queue.
      inner =
        sky("#dfe3e6") +
        `<rect x="${x + w * 0.06}" y="${y + h * 0.08}" width="${w * 0.5}" height="${h * 0.34}" fill="#1a1a1a"/>` +
        [0.14, 0.22, 0.3].map((fy) => `<rect x="${x + w * 0.1}" y="${y + h * fy}" width="${w * 0.42}" height="${h * 0.04}" fill="#3ddc84"/>`).join("") +
        `<rect x="${x + w * 0.62}" y="${y + h * 0.1}" width="${w * 0.3}" height="${h * 0.3}" fill="#f2c200"/><text x="${x + w * 0.77}" y="${y + h * 0.28}" font-family="${SANS}" font-size="${h * 0.1}" font-weight="bold" fill="#1a1a1a" text-anchor="middle">7,021</text>` +
        person(x + w * 0.14, y + h * 0.6, 1, "#1d4ed8") +
        person(x + w * 0.28, y + h * 0.64, 1, "#b91c1c") +
        person(x + w * 0.42, y + h * 0.68, 1, "#15803d") +
        person(x + w * 0.56, y + h * 0.6, 1, "#b45309") +
        person(x + w * 0.7, y + h * 0.64, 1, "#6d28d9") +
        person(x + w * 0.84, y + h * 0.68, 1, "#0e7490") +
        [0.14, 0.42, 0.7].map((fx) => `<rect x="${x + w * fx}" y="${y + h * 0.82}" width="${w * 0.09}" height="${h * 0.12}" rx="2" fill="#22303c"/>`).join("");
      break;
    }
    case 12: {
      // Maluku Sea cutaway: seismic waves from a glowing epicentre.
      inner =
        sky("#bfe3f0") +
        `<rect x="${x}" y="${y + h * 0.3}" width="${w}" height="${h * 0.2}" fill="#2e7fa8"/>` +
        `<path d="M ${x} ${y + h * 0.34} q ${w * 0.15} ${-h * 0.05} ${w * 0.3} 0 t ${w * 0.3} 0 t ${w * 0.3} 0" stroke="#ffffff" stroke-width="1.3" fill="none"/>` +
        `<rect x="${x}" y="${y + h * 0.5}" width="${w}" height="${h * 0.5}" fill="#c9a86a"/>` +
        `<path d="M ${x} ${y + h * 0.5} L ${x + w * 0.25} ${y + h * 0.62} L ${x + w * 0.5} ${y + h * 0.55} L ${x + w * 0.75} ${y + h * 0.68} L ${x + w} ${y + h * 0.58} L ${x + w} ${y + h} L ${x} ${y + h} Z" fill="#8a6a3f"/>` +
        `<circle cx="${x + w * 0.5}" cy="${y + h * 0.68}" r="${h * 0.09}" fill="#ff9a3c"/><circle cx="${x + w * 0.5}" cy="${y + h * 0.68}" r="${h * 0.16}" fill="none" stroke="#ff9a3c" stroke-width="1.4"/><circle cx="${x + w * 0.5}" cy="${y + h * 0.68}" r="${h * 0.24}" fill="none" stroke="#ff9a3c" stroke-width="1" opacity="0.6"/>` +
        `<path d="M ${x + w * 0.72} ${y + h * 0.3} q ${w * 0.06} ${h * 0.08} ${w * 0.12} 0 l ${-w * 0.02} ${-h * 0.05} l ${w * 0.03} ${-h * 0.06} Z" fill="#5b3a1e"/>` +
        `<rect x="${x + w * 0.78}" y="${y + h * 0.26}" width="${w * 0.06}" height="${h * 0.06}" fill="#ffffff"/><rect x="${x + w * 0.76}" y="${y + h * 0.32}" width="${w * 0.1}" height="${h * 0.05}" fill="#8a2f2f"/>`;
      break;
    }
    case 13: {
      // SEBIT rocket on its pad at Alcântara, palms and ocean behind.
      inner =
        sky("#bfe3f0") +
        `<rect x="${x}" y="${y + h * 0.68}" width="${w}" height="${h * 0.32}" fill="#2e7fa8"/>` +
        `<rect x="${x}" y="${y + h * 0.6}" width="${w}" height="${h * 0.1}" fill="#e8d5a3"/>` +
        `<rect x="${x + w * 0.36}" y="${y + h * 0.28}" width="${w * 0.08}" height="${h * 0.4}" fill="#5b6b74"/><rect x="${x + w * 0.56}" y="${y + h * 0.28}" width="${w * 0.08}" height="${h * 0.4}" fill="#5b6b74"/>` +
        `<rect x="${x + w * 0.46}" y="${y + h * 0.12}" width="${w * 0.08}" height="${h * 0.52}" rx="2" fill="#ffffff" stroke="#888"/>` +
        `<path d="M ${x + w * 0.46} ${y + h * 0.12} Q ${x + w * 0.5} ${y - h * 0.04} ${x + w * 0.54} ${y + h * 0.12} Z" fill="#1b7a3d"/>` +
        `<rect x="${x + w * 0.46}" y="${y + h * 0.4}" width="${w * 0.08}" height="${h * 0.05}" fill="#1b7a3d"/><text x="${x + w * 0.5}" y="${y + h * 0.44}" font-family="${SANS}" font-size="${h * 0.04}" fill="#ffffff" text-anchor="middle">SEBIT</text>` +
        `<line x1="${x + w * 0.14}" y1="${y + h * 0.62}" x2="${x + w * 0.14}" y2="${y + h * 0.42}" stroke="#5b3a1e" stroke-width="2"/><path d="M ${x + w * 0.14} ${y + h * 0.42} q ${-w * 0.1} ${-h * 0.08} ${-w * 0.14} ${h * 0.02} q ${w * 0.1} ${-h * 0.02} ${w * 0.14} ${h * 0.04} q ${w * 0.02} ${-h * 0.08} ${w * 0.1} ${-h * 0.06} q ${-w * 0.02} ${h * 0.08} ${-w * 0.1} ${h * 0.1} Z" fill="#1b7a3d"/>` +
        `<line x1="${x + w * 0.88}" y1="${y + h * 0.62}" x2="${x + w * 0.88}" y2="${y + h * 0.44}" stroke="#5b3a1e" stroke-width="2"/><path d="M ${x + w * 0.88} ${y + h * 0.44} q ${w * 0.1} ${-h * 0.08} ${w * 0.13} ${h * 0.02} q ${-w * 0.1} ${-h * 0.02} ${-w * 0.13} ${h * 0.04} Z" fill="#1b7a3d"/>`;
      break;
    }
    default:
      inner = sky("#dfe3e6");
  }
  return `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${clip})">${inner}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${RULE}" stroke-width="0.7"/>`;
}

// ---------------------------------------------------------------- layout

function kicker(s: Story, x: number, y: number, withField = true): string {
  const label = withField
    ? `${s.id} · ${s.region.toUpperCase()} · ${s.field.toUpperCase()}`
    : `${s.id} · ${s.region.toUpperCase()}`;
  const color = REGION_COLORS[s.region] ?? "#333333";
  return `<text x="${x}" y="${y}" font-family="${SANS}" font-size="8.5" font-weight="bold" fill="${color}">${esc(label)}</text>`;
}

function leadBlock(s: Story, x: number, y: number, w: number, sceneW: number, h: number, big: boolean): string {
  const sx = x + w - sceneW;
  const tx = x + 12;
  const tw = w - sceneW - 24;
  let out = scene(s.id, sx, y, sceneW, h);
  const headFs = big ? 20 : 13.5;
  const headLead = big ? 22 : 15;
  const bodyFs = big ? 10.5 : 8.5;
  const bodyLead = big ? 12.5 : 11;
  const whyFs = big ? 9.5 : 8.5;
  const whyLead = big ? 11.5 : 10;
  out += kicker(s, tx, y + (big ? 15 : 13));
  out += statusChip(tx + tw - chipW(s.status, big ? 8 : 7.5), y + (big ? 4 : 2), s.status, big ? 8 : 7.5);
  const headLines = wrapText(s.headline, headFs, tw, 2);
  const headY = y + (big ? 38 : 29);
  out += textBlock(tx, headY, headLines, headFs, headLead, INK, SERIF, "bold");
  const bodyY = headY + (headLines.length - 1) * headLead + (big ? 15 : 13);
  const bodyLines = wrapText(s.body, bodyFs, tw, 2);
  out += textBlock(tx, bodyY, bodyLines, bodyFs, bodyLead, "#333333", SERIF);
  const whyY = bodyY + (bodyLines.length - 1) * bodyLead + (big ? 12 : 10);
  const whyMax = big || headLines.length === 1 ? 2 : 1;
  const whyLines = wrapText("WHY IT MATTERS: " + s.why, whyFs, tw, whyMax);
  out += textBlock(tx, whyY, whyLines, whyFs, whyLead, "#555555", SERIF, "normal", "italic");
  const srcY = y + h - 5;
  out += `<text x="${tx}" y="${srcY}" font-family="${SANS}" font-size="8" fill="#666666">${esc(s.source)} · ${esc(s.time)} · 29 Nov 2026</text>`;
  return out;
}

function cardBlock(s: Story, x: number, y: number, w: number, h: number): string {
  const sceneH = 34;
  let out = scene(s.id, x, y, w, sceneH);
  const tx = x + 6;
  const tw = w - 12;
  out += kicker(s, tx, y + sceneH + 11, false);
  out += statusChip(x + w - chipW(s.status, 7.5) - 4, y + sceneH + 2, s.status, 7.5);
  const headLines = wrapText(s.headline, 10.5, tw, 2);
  out += textBlock(tx, y + sceneH + 24, headLines, 10.5, 10.5, INK, SERIF, "bold");
  const bodyY = y + sceneH + 24 + headLines.length * 10.5 + 1;
  const bodyLines = wrapText(s.body, 8.5, tw, 2);
  out += textBlock(tx, bodyY, bodyLines, 8.5, 9, "#333333", SERIF);
  const whyY = bodyY + (bodyLines.length - 1) * 9 + 11;
  const whyLines = wrapText("WHY IT MATTERS: " + s.why, 8, tw, 1);
  out += textBlock(tx, whyY, whyLines, 8, 9.5, "#555555", SERIF, "normal", "italic");
  out += `<text x="${tx}" y="${y + h - 4}" font-family="${SANS}" font-size="7.5" fill="#666666">${esc(s.source)} · ${esc(s.time)}</text>`;
  return out;
}

function buildSvg(mapBase64: string): string {
  const parts: string[] = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`);
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="${IVORY}"/>`);

  // ---- masthead
  parts.push(`<text x="${W / 2}" y="20" font-family="${SANS}" font-size="11" font-weight="bold" letter-spacing="6" fill="${INK}" text-anchor="middle">THE WORLD</text>`);
  parts.push(`<text x="${W / 2}" y="72" font-family="${SERIF}" font-size="54" font-weight="bold" fill="${INK}" text-anchor="middle">Sunday 29 November 2026</text>`);
  parts.push(`<text x="${W / 2}" y="92" font-family="${SERIF}" font-size="13" font-style="italic" fill="${RED}" text-anchor="middle">Spain votes · OPEC+ meets on 2027 output · Bondi hero honoured with the Cross of Valour</text>`);
  parts.push(`<text x="${W / 2}" y="107" font-family="${SANS}" font-size="10.5" font-weight="bold" fill="${INK}" text-anchor="middle">35 DATED STORIES · 9 REGIONS · 14 FIELDS · ALL FROM SUNDAY 29 NOVEMBER 2026</text>`);
  parts.push(rule(MX, 112, CW, 1.4));

  // ---- region chips
  {
    const gap = 4;
    const cw = (CW - gap * (REGIONS.length - 1)) / REGIONS.length;
    REGIONS.forEach((r, i) => {
      const x = MX + i * (cw + gap);
      parts.push(`<rect x="${x}" y="117" width="${cw}" height="20" rx="3" fill="${r.color}"/>`);
      parts.push(`<text x="${x + cw / 2}" y="130.5" font-family="${SANS}" font-size="9" font-weight="bold" fill="#ffffff" text-anchor="middle">${esc(r.name)} ${r.n}</text>`);
    });
  }

  // ---- timeline
  parts.push(`<text x="${MX}" y="152" font-family="${SANS}" font-size="10" font-weight="bold" fill="${INK}">THE DAY IN UTC</text>`);
  parts.push(rule(MX + 108, 149, CW - 108, 0.8));
  {
    const colW = CW / TIMELINE.length;
    TIMELINE.forEach((item, i) => {
      const x = MX + i * colW + (i === 0 ? 0 : 4);
      parts.push(`<text x="${x}" y="166" font-family="${SANS}" font-size="10" font-weight="bold" fill="${RED}">${item.t}</text>`);
      const lines = wrapText(item.label, 8.5, colW - 10, 2);
      parts.push(textBlock(x, 178, lines, 8.5, 10.5, "#333333", SANS));
    });
  }
  parts.push(rule(MX, 186, CW, 1));

  // ---- leads
  const lead1 = LEADS[0];
  parts.push(`<rect x="${MX}" y="192" width="${CW}" height="106" fill="#fdfaf2" stroke="${RULE}" stroke-width="0.7"/>`);
  parts.push(leadBlock(lead1, MX, 192, CW, 310, 106, true));
  {
    const lw = (CW - 8) / 2;
    LEADS.slice(1).forEach((s, i) => {
      const x = MX + i * (lw + 8);
      parts.push(`<rect x="${x}" y="304" width="${lw}" height="92" fill="#fdfaf2" stroke="${RULE}" stroke-width="0.7"/>`);
      parts.push(leadBlock(s, x, 304, lw, 118, 92, false));
    });
  }
  parts.push(rule(MX, 402, CW, 1));

  // ---- illustrated cards
  parts.push(`<text x="${MX}" y="415" font-family="${SANS}" font-size="10" font-weight="bold" fill="${INK}">MORE FROM SUNDAY — 10 DRAWN STORIES</text>`);
  parts.push(rule(MX + 232, 412, CW - 232, 0.8));
  {
    const gap = 4;
    const cw = (CW - gap * 4) / 5;
    const ch = 114;
    ILLUSTRATED.forEach((s, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = MX + col * (cw + gap);
      const y = 421 + row * (ch + 4);
      parts.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#fdfaf2" stroke="${RULE}" stroke-width="0.7"/>`);
      parts.push(cardBlock(s, x, y, cw, ch));
    });
  }

  // ---- map
  const mapY = 669;
  const mapH = 136;
  const mapW = 520;
  parts.push(`<text x="${MX}" y="${mapY - 8}" font-family="${SANS}" font-size="11" font-weight="bold" fill="${INK}">WHERE IT HAPPENED — PINS 1–13 · NASA BLUE MARBLE</text>`);
  parts.push(rule(MX + 330, mapY - 11, CW - 330, 0.8));
  {
    // Equirectangular: displayed image width follows from the latitude span.
    const latTop = 60;
    const latBot = -36.9;
    const span = latTop - latBot;
    const dispW = (360 * mapH) / span;
    const dispH = dispW / 2;
    const imgX = MX - (dispW - mapW) / 2;
    const imgY = mapY - ((90 - latTop) / 180) * dispH;
    const pin = (lat: number, lon: number): [number, number] => [
      imgX + ((lon + 180) / 360) * dispW,
      imgY + ((90 - lat) / 180) * dispH,
    ];
    const nudges: Record<number, [number, number]> = {
      1: [0, 0],
      2: [6, -6],
      3: [6, -12],
      4: [-4, 4],
      5: [0, -6],
      6: [-14, -18],
      7: [0, 0],
      8: [0, 0],
      9: [-6, 10],
      10: [-5, 4],
      11: [6, -6],
      12: [0, 0],
      13: [0, 0],
    };
    parts.push(`<clipPath id="map-clip"><rect x="${MX}" y="${mapY}" width="${mapW}" height="${mapH}"/></clipPath>`);
    if (mapBase64) {
      parts.push(`<g clip-path="url(#map-clip)"><image href="data:image/jpeg;base64,${mapBase64}" x="${imgX.toFixed(1)}" y="${imgY.toFixed(1)}" width="${dispW.toFixed(1)}" height="${dispH.toFixed(1)}"/></g>`);
    } else {
      parts.push(`<rect x="${MX}" y="${mapY}" width="${mapW}" height="${mapH}" fill="#1b4d6b"/>`);
    }
    parts.push(`<rect x="${MX}" y="${mapY}" width="${mapW}" height="${mapH}" fill="none" stroke="${RULE}" stroke-width="0.8"/>`);
    const all = [...LEADS, ...ILLUSTRATED];
    for (const s of all) {
      const [px, py] = pin(s.lat, s.lon);
      const [dx, dy] = nudges[s.id] ?? [0, 0];
      const cx = px + dx;
      const cy = py + dy;
      parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="11" fill="#c8102e" stroke="#ffffff" stroke-width="2.5"/>`);
      parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 4).toFixed(1)}" font-family="${SANS}" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">${s.id}</text>`);
    }
    // legend beside the map
    const lx = MX + mapW + 10;
    const lw = CW - mapW - 10;
    const colW = lw / 2;
    all.forEach((s, i) => {
      const col = i < 7 ? 0 : 1;
      const row = i < 7 ? i : i - 7;
      const x = lx + col * colW;
      const y = mapY + 14 + row * 22;
      parts.push(`<circle cx="${x + 8}" cy="${y - 3}" r="8" fill="#c8102e" stroke="#ffffff" stroke-width="1.5"/>`);
      parts.push(`<text x="${x + 8}" y="${y}" font-family="${SANS}" font-size="8" font-weight="bold" fill="#ffffff" text-anchor="middle">${s.id}</text>`);
      parts.push(`<text x="${x + 20}" y="${y}" font-family="${SANS}" font-size="8.5" fill="${INK}">${esc(s.place)}</text>`);
    });
  }

  // ---- numbers
  const numY = 817;
  parts.push(`<text x="${MX}" y="${numY}" font-family="${SANS}" font-size="10" font-weight="bold" fill="${INK}">THE DAY IN NUMBERS</text>`);
  parts.push(rule(MX + 128, numY - 3, CW - 128, 0.8));
  {
    const colW = CW / NUMBERS.length;
    NUMBERS.forEach((n, i) => {
      const x = MX + i * colW + (i === 0 ? 0 : 6);
      parts.push(`<text x="${x}" y="${numY + 18}" font-family="${SERIF}" font-size="19" font-weight="bold" fill="${RED}">${esc(n.v)}</text>`);
      const lines = wrapText(n.label, 8.5, colW - 12, 2);
      parts.push(textBlock(x, numY + 29, lines, 8.5, 10.5, "#333333", SANS));
    });
  }
  parts.push(rule(MX, 861, CW, 1));

  // ---- briefs
  parts.push(`<text x="${MX}" y="874" font-family="${SANS}" font-size="11" font-weight="bold" fill="${INK}">ALSO ON SUNDAY 29 NOVEMBER — 22 MORE DATED STORIES</text>`);
  {
    const colW = (CW - 24) / 3;
    BRIEFS.forEach((b, i) => {
      const col = Math.floor(i / 8);
      const row = i % 8;
      const x = MX + col * (colW + 12);
      const y = 888 + row * 12;
      const full = `${b.id}. ${b.headline} — ${b.source}`;
      let shown = full;
      while (estWidth(shown, 8.5) * 1.12 > colW && shown.length > 10) shown = shown.slice(0, -4) + "…";
      parts.push(`<text x="${x}" y="${y}" font-family="${SANS}" font-size="8.5" fill="${INK}">${esc(shown)}</text>`);
    });
  }

  // ---- date check
  const dcY = 976;
  parts.push(`<rect x="${MX}" y="${dcY}" width="${CW}" height="32" fill="#efe6cf" stroke="${RULE}" stroke-width="0.7"/>`);
  parts.push(`<text x="${MX + 8}" y="${dcY + 12}" font-family="${SANS}" font-size="7.5" font-weight="bold" fill="${INK}">DATE CHECK — LEFT OUT (other days): ${esc(LEFT_OUT.join(" · "))}</text>`);
  parts.push(`<text x="${MX + 8}" y="${dcY + 25}" font-family="${SANS}" font-size="7.5" font-weight="bold" fill="${INK}">NOT YET (still pending): ${esc(NOT_YET.join(" · "))}</text>`);

  // ---- footer
  parts.push(`<text x="${MX}" y="1014" font-family="${SANS}" font-size="7.5" fill="#555555">HOW SURE: OFFICIAL — on record · CONFIRMED — 2+ wire services · REPORTED — one outlet · CLAIM — one party's claim · All art drawn for this edition</text>`);
  parts.push(`<text x="${MX}" y="1021" font-family="${SANS}" font-size="7.5" fill="#555555">Sources (29 Nov reports): Reuters, AP, AAP, India Today, GMA News, The Independent, Spaceflight Now, Le Monde, Al Jazeera, Euronews, DongA Science, USGS, Tennishead.</text>`);
  parts.push(`</svg>`);
  return parts.join("\n");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  let mapBase64 = "";
  try {
    const mapPath = new URL("./assets/blue-marble.jpg", import.meta.url);
    mapBase64 = readFileSync(mapPath).toString("base64");
  } catch {
    process.stderr.write("warning: blue-marble.jpg not found, using plain ocean\n");
  }
  const svg = buildSvg(mapBase64);
  writeFileSync(`${outDir}/entry.svg`, svg, "utf8");
  const pngPath = new URL("./entry.png", import.meta.url);
  if (existsSync(pngPath)) {
    writeFileSync(`${outDir}/entry.png`, readFileSync(pngPath));
  } else {
    process.stderr.write("warning: entry.png not present yet, wrote entry.svg only\n");
  }
}

main();
