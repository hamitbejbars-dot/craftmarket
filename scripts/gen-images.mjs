// Generates simple local SVG product illustrations (no external images needed).
import { writeFileSync } from "node:fs";

const items = [
  [1, "mug", "#efe6d8", "#c9b79c", "#f5efe4"], [2, "vase", "#f4dccb", "#c46f4b", "#d98a62"],
  [3, "bowls", "#dde8f1", "#4a6f94", "#6f95ba"], [4, "stripes", "#efe3cf", "#8a5a3c", "#d0a46c"],
  [5, "pouch", "#e8eadb", "#5f7f55", "#c8b89a"], [6, "runner", "#e6e6e6", "#8a8a8a", "#e08a3c"],
  [7, "board", "#f1e5cf", "#b78850", "#d9b27a"], [8, "spoons", "#f3ebdd", "#d1b184", "#e8d3ae"],
  [9, "organizer", "#e9ded3", "#5a3d2b", "#7c5a43"], [10, "ring", "#e9edf4", "#9aa5b5", "#dfe7f3"],
  [11, "beads", "#f6e8e0", "#d9604c", "#3b8ea5"], [12, "candle", "#f6e6cf", "#b8742f", "#f2a93b"],
  [13, "tapers", "#f7efd8", "#e0b84a", "#f2d680"],
];

function art(kind, dark, light) {
  switch (kind) {
    case "mug": return `<rect x="110" y="130" width="140" height="150" rx="18" fill="${light}" stroke="${dark}" stroke-width="4"/><path d="M250 165c50 0 50 80 0 80" fill="none" stroke="${dark}" stroke-width="14"/><g fill="${dark}" opacity=".5"><circle cx="150" cy="170" r="3"/><circle cx="190" cy="210" r="3"/><circle cx="215" cy="160" r="3"/><circle cx="165" cy="245" r="3"/></g>`;
    case "vase": return `<path d="M165 70h70v40c60 30 70 120 10 180h-90c-60-60-50-150 10-180z" fill="${light}" stroke="${dark}" stroke-width="4"/><path d="M130 190h140" stroke="${dark}" stroke-width="4" opacity=".5"/>`;
    case "bowls": return [0,1,2].map(i=>`<ellipse cx="${200}" cy="${250-i*50}" rx="${130-i*30}" ry="${28}" fill="${light}" stroke="${dark}" stroke-width="4"/><path d="M${70+i*30} ${250-i*50}q${130-i*30} ${110-i*20} ${260-i*60} 0" fill="${light}" stroke="${dark}" stroke-width="4"/>`).join("");
    case "stripes": return `<rect x="60" y="90" width="280" height="220" rx="8" fill="${light}"/>` + [0,1,2,3,4].map(i=>`<rect x="60" y="${110+i*40}" width="280" height="16" fill="${dark}" opacity="${0.35+i*0.12}"/>`).join("");
    case "pouch": return `<rect x="80" y="140" width="240" height="140" rx="22" fill="${light}" stroke="${dark}" stroke-width="3"/><path d="M95 150h210" stroke="#444" stroke-width="4" stroke-dasharray="6 5"/><path d="M150 225l25-35 25 35-25 35z M200 225l25-35 25 35-25 35z" fill="none" stroke="${dark}" stroke-width="5"/>`;
    case "runner": return `<rect x="30" y="170" width="340" height="70" fill="${dark}" opacity=".35"/>` + [0,1,2,3,4,5].map(i=>`<path d="M${60+i*50} 180l15 25-15 25-15-25z" fill="${light}"/>`).join("");
    case "board": return `<circle cx="200" cy="190" r="115" fill="${light}" stroke="${dark}" stroke-width="5"/><path d="M130 150q70 20 140 0M125 200q75 20 150 0M140 245q60 15 120 0" fill="none" stroke="${dark}" stroke-width="3" opacity=".5"/><rect x="190" y="52" width="20" height="30" rx="8" fill="#6b4a2b"/>`;
    case "spoons": return [[110,-18],[200,0],[290,18]].map(([x,r])=>`<g transform="rotate(${r} ${x} 200)"><ellipse cx="${x}" cy="110" rx="32" ry="48" fill="${light}" stroke="${dark}" stroke-width="4"/><rect x="${x-9}" y="150" width="18" height="140" rx="9" fill="${light}" stroke="${dark}" stroke-width="4"/></g>`).join("");
    case "organizer": return `<rect x="70" y="120" width="260" height="150" rx="10" fill="${dark}"/><rect x="90" y="140" width="70" height="110" rx="6" fill="${light}"/><rect x="170" y="140" width="70" height="110" rx="6" fill="${light}"/><rect x="250" y="170" width="60" height="80" rx="6" fill="${light}"/>`;
    case "ring": return `<circle cx="200" cy="215" r="75" fill="none" stroke="${dark}" stroke-width="18"/><circle cx="200" cy="130" r="26" fill="${light}" stroke="${dark}" stroke-width="6"/><circle cx="192" cy="122" r="7" fill="#fff" opacity=".8"/>`;
    case "beads": return `<path d="M60 200q140 110 280 0" fill="none" stroke="#444" stroke-width="4"/>` + Array.from({length:11},(_,i)=>{const t=i/10;const x=60+t*280;const y=200+Math.sin(t*Math.PI)*55;return `<circle cx="${x}" cy="${y}" r="17" fill="${i%2?light:dark}"/>`}).join("");
    case "candle": return `<rect x="120" y="150" width="160" height="140" rx="20" fill="${dark}" opacity=".85"/><rect x="130" y="170" width="140" height="100" rx="14" fill="#fff" opacity=".35"/><path d="M200 70q30 40 0 70q-30-30 0-70z" fill="${light}"/><rect x="197" y="135" width="6" height="25" fill="#333"/>`;
    case "tapers": return [150,250].map(x=>`<rect x="${x-18}" y="120" width="36" height="170" rx="6" fill="${light}" stroke="${dark}" stroke-width="3"/><path d="M${x} 65q22 30 0 52q-22-22 0-52z" fill="#f08a24"/>`).join("");
  }
}

for (const [id, kind, bg, dark, light] of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><ellipse cx="200" cy="330" rx="120" ry="14" fill="#000" opacity=".08"/>${art(kind, dark, light)}</svg>`;
  writeFileSync(`public/products/${id}.svg`, svg);
}
console.log("generated", items.length);
