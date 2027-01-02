/* Grin 3.40 · comportamentos em JavaScript; inclua com <script src="grin.js" defer> · https://github.com/saulossorio/grin
   Gerado por tools/bundle.mjs a partir dos arquivos do repositório. Não edite à mão. */
'use strict';
const Grin = (window.Grin = window.Grin || {});
Grin.version = '3.40';

// ---------- scripts/utils.js ----------
{
// Grin: utilities. Icons (2 px stroke, Lucide drawings), WCAG contrast (hex, rgb and oklch) and token reading.
// The icon drawings come from Lucide (https://lucide.dev), ISC License, Copyright (c) Lucide Contributors.

const ICONS = {
  // navigation and layout
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'maximize-2': '<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',
  'minimize-2': '<path d="m14 10 7-7"/><path d="M20 10h-6V4"/><path d="m3 21 7-7"/><path d="M4 14h6v6"/>',
  'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  sidebar: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  table: '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
  columns: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  'grip-vertical': '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
  pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  accessibility: '<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>',
  workflow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  // entities
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  'clipboard-check': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  // actions
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  merge: '<path d="m8 6 4-4 4 4"/><path d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"/><path d="m20 22-5-5"/>',
  'more-horizontal': '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'trending-up': '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
  // status
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  // preferences
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  contrast: '<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',
  // tutorials and help
  sliders: '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
  'corner-down-left': '<path d="M20 4v7a4 4 0 0 1-4 4H4"/><path d="m9 10-5 5 5 5"/>',
  keyboard: '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  pointer: '<path d="M14 4.1 12 6"/><path d="m5.1 8-2.9-.8"/><path d="m6 12-1.9 2"/><path d="M7.2 2.2 8 5.1"/><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/>',
  type: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
  'zoom-in': '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
  // data origin
  'shield-check': '<path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  approx: '<path d="M4 9.5c2.7-2.6 5.3-2.6 8 0s5.3 2.6 8 0"/><path d="M4 15.5c2.7-2.6 5.3-2.6 8 0s5.3 2.6 8 0"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01" stroke-width="2.6"/>',
  ruler: '<path d="M3.5 16.5 16.5 3.5l4 4-13 13z"/><path d="M7.5 12.5l2 2M10.5 9.5l2 2M13.5 6.5l2 2"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'help-circle': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  'book-open': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/>',
  'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  'arrow-up-down': '<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
  'arrow-right-left': '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  rows: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3"/><path d="M21 15H3"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  wand: '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>',
  sparkles: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/>',
  'file-text': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  unlink: '<path d="m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"/><line x1="8" x2="8" y1="2" y2="5"/><line x1="2" x2="5" y1="8" y2="8"/><line x1="16" x2="16" y1="19" y2="22"/><line x1="19" x2="22" y1="16" y2="16"/>',
  menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  'more-vertical': '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
  calendar: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  message: '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
  list: '<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  landmark: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/>',
  'brush-cleaning': '<path d="m16 22-1-4"/><path d="M19 13.99a1 1 0 0 0 1-1V12a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v.99a1 1 0 0 0 1 1"/><path d="M5 14h14l1.973 6.767A1 1 0 0 1 20 22H4a1 1 0 0 1-.973-1.233z"/><path d="m8 22 1-4"/>',
  'circle-pause': '<circle cx="12" cy="12" r="10"/><line x1="10" x2="10" y1="15" y2="9"/><line x1="14" x2="14" y1="15" y2="9"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
};

// SVG string for an icon. Decorative by default (aria-hidden); the meaning comes from the text next to it.
const icon = (name, size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] ?? ''}</svg>`;

// Replaces every <i data-icon="name" data-size="14"></i> under root with its SVG.
function paintIcons(root = document) {
  root.querySelectorAll('i[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon, +(el.dataset.size || 16)); });
}

/* ---------- WCAG 2 contrast ---------- */
function oklchToLinear(L, C, H) {
  const h = (H * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map((v) => Math.min(1, Math.max(0, v)));
}
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

// Any CSS color (hex, rgb(), oklch()) as linear [r, g, b] from 0 to 1. Alpha is ignored. null when unknown.
function parseColor(color) {
  const s = String(color).trim();
  let m = s.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/i);
  if (m) return oklchToLinear(m[2] ? m[1] / 100 : +m[1], +m[3], +m[4]);
  m = s.match(/^#([0-9a-f]{6})$/i);
  if (m) return [0, 2, 4].map((i) => toLinear(parseInt(m[1].slice(i, i + 2), 16) / 255));
  m = s.match(/^#([0-9a-f]{3})$/i);
  if (m) return [...m[1]].map((c) => toLinear(parseInt(c + c, 16) / 255));
  m = s.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/i);
  if (m) return [m[1], m[2], m[3]].map((v) => toLinear(v / 255));
  return null;
}
const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

// Contrast ratio between two colors (1 to 21), or null if a color can't be read.
function contrast(a, b) {
  const ca = parseColor(a), cb = parseColor(b);
  if (!ca || !cb) return null;
  const [hi, lo] = [luminance(ca), luminance(cb)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
const toHex = (color) => {
  const c = parseColor(color);
  return c ? '#' + c.map((v) => Math.round(toGamma(v) * 255).toString(16).padStart(2, '0')).join('') : color;
};

// Current value of a CSS custom property (without the leading --).
const token = (name, el = document.documentElement) => getComputedStyle(el).getPropertyValue(`--${name}`).trim();
Object.assign(Grin, { ICONS, icon, paintIcons, parseColor, contrast, toHex, token });
}

// ---------- scripts/theme.js ----------
{
// Grin: theme, contrast, density and font scale. The person's choice is kept in localStorage.
// Theme: 'system' (no attribute: follows the OS), 'light' or 'dark'.
// Contrast is separate and works with either theme: 'system' (no attribute: follows prefers-contrast), 'more' or 'normal'.
// Markup hooks (no extra JS needed):
//   <select data-theme-select>               options: system, light, dark
//   <button data-set-theme="dark">           sets a theme
//   <button data-theme-toggle>               toggles light/dark; shows a sun ("Tema claro") in the dark theme and a moon ("Tema escuro") in the light theme
//   <button data-contrast-toggle>            turns high contrast on/off; aria-pressed shows the state (or a checkbox switch: checked)
//   <input type="radio" data-set-density value="compact|comfortable">
//   <input type="radio" data-set-scale value="100|112|125">  or  <input type="range" class="slider" data-set-scale min="100" max="125" data-stops="100,112.5,125">
//   (the slider moves freely while dragged and the font size changes once, on release, after it settles on a stop)
// ?theme=dark and ?contrast=more in the URL set them on load (handy to share a preview). ?theme=hc = high contrast.
// To avoid a flash of the wrong theme, also put the inline snippet from README.md in <head>.

const { icon } = Grin;
const KEY = 'grin';
const read = (k, fallback) => { try { return localStorage.getItem(`${KEY}-${k}`) ?? fallback; } catch { return fallback; } };
const write = (k, v) => { try { localStorage.setItem(`${KEY}-${k}`, v); } catch { /* private mode: lasts for this visit */ } };
const root = document.documentElement;
const announce = () => root.dispatchEvent(new CustomEvent('grin:theme', { detail: { theme: effectiveTheme(), contrast: effectiveContrast() } }));

const getTheme = () => read('theme', 'system');
const getContrast = () => read('contrast', 'system');
const effectiveTheme = () => {
  const t = getTheme();
  if (t !== 'system') return t;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};
const effectiveContrast = () => {
  const c = getContrast();
  if (c !== 'system') return c;
  return matchMedia('(prefers-contrast: more)').matches ? 'more' : 'normal';
};

function setTheme(theme) {
  if (theme === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', theme);
  write('theme', theme);
  sync(); announce();
}
function setContrast(contrast) {
  if (contrast === 'system') root.removeAttribute('data-contrast'); else root.setAttribute('data-contrast', contrast);
  write('contrast', contrast);
  sync(); announce();
}
function setDensity(density) {
  if (density === 'comfortable') root.setAttribute('data-density', 'comfortable'); else root.removeAttribute('data-density');
  write('density', density);
  sync();
}
function setScale(scale) {
  if (scale === '100') root.removeAttribute('data-scale'); else root.setAttribute('data-scale', scale);
  write('scale', scale);
  sync();
}

// Brings every control on the page in line with the current choice.
function sync() {
  const t = getTheme(), d = read('density', 'compact'), s = read('scale', '100');
  document.querySelectorAll('[data-theme-select]').forEach((el) => { el.value = t; });
  document.querySelectorAll('button[data-set-theme]').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.setTheme === t)));
  document.querySelectorAll('[data-contrast-toggle]').forEach((el) => { if (el.matches('input')) el.checked = effectiveContrast() === 'more'; else el.setAttribute('aria-pressed', String(effectiveContrast() === 'more')); });
  document.querySelectorAll('input[data-set-density]').forEach((el) => { el.checked = el.value === d; });
  document.querySelectorAll('input[data-set-scale]').forEach((el) => {
    // 'input' only repaints the slider; a 'change' here would call setScale again, in a loop
    if (el.type === 'range') { el.value = s === '112' ? '112.5' : s; el.dispatchEvent(new Event('input', { bubbles: true })); } else el.checked = el.value === s;
  });
  const dark = effectiveTheme() === 'dark';
  document.querySelectorAll('[data-theme-toggle]').forEach((el) => {
    const label = dark ? 'Tema claro' : 'Tema escuro';
    const text = el.querySelector('.label'); if (text) text.textContent = label; else el.setAttribute('aria-label', label);
    const ic = el.querySelector('svg, i[data-icon]');
    if (ic) { const size = +(ic.getAttribute('width') || ic.dataset.size || 16); ic.outerHTML = icon(dark ? 'sun' : 'moon', size); }
  });
}

// Apply on load. The old 'hc' theme value becomes light + high contrast.
const params = new URLSearchParams(location.search);
const fromUrl = params.get('theme');
if (fromUrl === 'hc') { write('theme', 'light'); write('contrast', 'more'); } else if (['light', 'dark', 'system'].includes(fromUrl)) write('theme', fromUrl);
if (['more', 'normal', 'system'].includes(params.get('contrast'))) write('contrast', params.get('contrast'));
if (getTheme() === 'hc') { write('theme', 'light'); write('contrast', 'more'); }
// Only applies a saved choice. With no choice it leaves data-theme as it is, so a tool that set its own theme
// before this script ran keeps it.
const t0 = getTheme(); if (t0 !== 'system') root.setAttribute('data-theme', t0);
const c0 = getContrast(); if (c0 !== 'system') root.setAttribute('data-contrast', c0);
if (read('density', 'compact') === 'comfortable') root.setAttribute('data-density', 'comfortable');
const s0 = read('scale', '100'); if (s0 !== '100') root.setAttribute('data-scale', s0);

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync, { once: true }); else sync();
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.matches('[data-theme-select]')) setTheme(el.value);
  else if (el.matches('input[data-set-density]')) setDensity(el.value);
  else if (el.matches('input[data-set-scale]')) setScale(String(Math.floor(+el.value)));
});
document.addEventListener('click', (e) => {
  const c = e.target.closest?.('[data-contrast-toggle]');
  if (c) { setContrast(effectiveContrast() === 'more' ? 'normal' : 'more'); return; }
  const el = e.target.closest?.('button[data-set-theme], [data-theme-toggle]');
  if (!el) return;
  setTheme(el.hasAttribute('data-theme-toggle') ? (effectiveTheme() === 'dark' ? 'light' : 'dark') : el.dataset.setTheme);
});
// Controls drawn later by a script (a redrawn sidebar, a dialog) get the current state as soon as they appear.
// sync() replaces only the icon inside the button, which never matches the selector, so it does not loop.
const CONTROLS = '[data-theme-toggle], [data-theme-select], button[data-set-theme], [data-contrast-toggle], input[data-set-density], input[data-set-scale]';
let syncQueued = false;
const startObserver = () => new MutationObserver((list) => {
  if (syncQueued || !list.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1 && (n.matches(CONTROLS) || n.querySelector(CONTROLS))))) return;
  syncQueued = true;
  queueMicrotask(() => { syncQueued = false; sync(); });
}).observe(document.body, { childList: true, subtree: true });
if (document.body) startObserver(); else document.addEventListener('DOMContentLoaded', startObserver, { once: true });
for (const q of ['(prefers-color-scheme: dark)', '(prefers-contrast: more)']) {
  matchMedia(q).addEventListener('change', () => { sync(); announce(); });
}
Object.assign(Grin, { getTheme, getContrast, effectiveTheme, effectiveContrast, setTheme, setContrast, setDensity, setScale, sync });
}

// ---------- scripts/animations.js ----------
{
// Grin: reusable motion. Rules: short (120 to 220 ms), only as a response to an action, never hiding content.
// With "reduce motion" on, nothing moves and the end state shows at once.
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const duration = () => parseInt(cssVar('--dur'), 10) || 160;
const easing = () => cssVar('--ease') || 'ease-out';

// Briefly highlights something that changed (a saved row, a recalculated value).
function flash(el) {
  if (reducedMotion() || !el) return;
  el.animate([{ backgroundColor: cssVar('--highlight') }, { backgroundColor: 'transparent' }], { duration: 900, easing: 'ease-out' });
}

// Value that changes. updateValue(el, text) writes the text and, when it differs from the one on the screen, plays
// .value-changed (the new text fades in and the background marks the change). Returns true when the text changed.
// markChanged(el) plays the same movement on an element the page has already redrawn with the new value.
// With "reduce motion" on, the text changes at once.
function markChanged(el) {
  if (!el || reducedMotion()) return;
  el.classList.remove('value-changed'); void el.offsetWidth; el.classList.add('value-changed');
  const done = (e) => { if (e.target !== el || e.animationName !== 'grin-value-mark') return; el.classList.remove('value-changed'); el.removeEventListener('animationend', done); };
  el.addEventListener('animationend', done);
}
function updateValue(el, text) {
  if (!el) return false;
  const next = String(text ?? '');
  if (el.textContent === next) return false;
  el.textContent = next;
  markChanged(el);
  return true;
}
// Element that appears on a screen already shown (a badge, a source seal): plays .appear once.
function appear(el) {
  if (!el || reducedMotion()) return;
  el.classList.remove('appear'); void el.offsetWidth; el.classList.add('appear');
  const done = (e) => { if (e.target !== el) return; el.classList.remove('appear'); el.removeEventListener('animationend', done); };
  el.addEventListener('animationend', done);
}

// Entrance of a new element (toast, item added to a list).
function enter(el, { y = 6 } = {}) {
  if (reducedMotion() || !el) return;
  el.animate([{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], { duration: duration(), easing: easing() });
}

// Scrolls to an element, smooth only when motion is allowed.
function scrollToElement(el) {
  el?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

// Closes a menu or any floating layer with the exit animation, then hides or removes it.
// closeMenu(el) hides it (el.hidden = true); closeMenu(el, { remove: true }) takes it out of the page.
function closeMenu(el, { remove = false } = {}) {
  if (!el) return;
  const done = () => { el.classList.remove('closing'); if (remove) el.remove(); else el.hidden = true; };
  if (reducedMotion()) { done(); return; }
  el.classList.add('closing');
  setTimeout(done, 140);
}
Object.assign(Grin, { reducedMotion, flash, markChanged, updateValue, appear, enter, scrollToElement, closeMenu });
}

// ---------- scripts/view.js ----------
{
// Grin: screen and step change with the View Transitions API.
// swapView(update, { direction }) runs update() (the function that redraws the screen or the step) inside a view
// transition. The element with .view-swap (one per page) animates: the old content fades out and the new one comes in
// from the right ('forward', the default), from the left ('back') or only fades in ('none'). The rest of the page,
// page header included, stays in place. Durations come from the motion tokens (--dur-fast out, --dur-slow in).
// Without the API, or with "reduce motion" on, update() runs directly and nothing moves.
// Returns a Promise that resolves when the movement ends (at once when there is no movement).
function swapView(update, { direction = 'forward' } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof document.startViewTransition !== 'function') {
    return Promise.resolve().then(update).then(() => undefined);
  }
  const root = document.documentElement;
  root.dataset.viewSwap = ['back', 'none'].includes(direction) ? direction : 'forward';
  const t = document.startViewTransition(update);
  t.ready.catch(() => {});
  return t.finished.catch(() => {}).finally(() => { if (!document.activeViewTransition || document.activeViewTransition === t) delete root.dataset.viewSwap; });
}
Object.assign(Grin, { swapView });
}

// ---------- scripts/morph.js ----------
{
// Grin: redraw of a part of the page that keeps the elements already on screen.
// morph(el, html, { key }) makes the content of `el` equal to `html` (a string, or a node whose children are used).
// Elements that exist on both sides stay and only change attributes and text, so the transitions of the components,
// the focus and the scroll positions continue. Elements that exist on one side only are added or removed.
//   Matching: elements pair up by tag and key, in order. The key is id, data-key, data-id, name or href; `key(el)`
//     replaces it. Lists that change order need a key on each item.
//   Form fields: the value on the page follows the html. The field in use keeps what the person typed until the html
//     brings another value for it.
//   data-morph="keep": the element stays as it is, with everything inside it. For parts filled by another script.
//   Sortable and resizable tables, filters and comboboxes that Grin already set up are replaced by a new copy, because the
//     set-up adds elements to them. Call setupTables() or setupFilters() afterwards, as with innerHTML.
//   Parts that Grin adds stay (sidebar buttons and states, tab indicator). <i data-icon> becomes the SVG before the comparison.
//   Listeners stay with the elements. Attach them once, or listen on a parent that is not redrawn.
// Fires grin:morph on `el` at the end.
const { paintIcons } = Grin;
const FIELDS = { INPUT: 1, SELECT: 1, TEXTAREA: 1 };
const OWN_PARTS = '.sidebar-toggle, .sidebar-menu-button, .tabs-indicator';
const SET_UP = '[data-grin-table], [data-grin-filter], [data-grin-combobox]';
const isOwn = (n) => n.nodeType === 1 && n.matches(OWN_PARTS);
const ownClasses = (el) => (el.classList.contains('sidebar') ? ['collapsed', 'expanding', 'open'] : el.classList.contains('app') ? ['sidebar-collapsed'] : el.classList.contains('tabs') ? ['tabs-ready'] : []);
const defaultKey = (el) => el.id || el.dataset.key || el.dataset.id || el.getAttribute('name') || el.getAttribute('href') || '';

function morph(el, html, { key = defaultKey } = {}) {
  let source = html;
  if (typeof html === 'string') { const t = document.createElement('template'); t.innerHTML = html; source = t.content; }
  paintIcons(source);
  const nameOf = (n) => (n.nodeType === 1 ? `${n.nodeName}#${key(n)}` : String(n.nodeType));
  const active = document.activeElement;
  const fresh = (n) => document.importNode(n, true);

  const attributes = (a, b) => {
    const inSidebar = !!a.closest('.sidebar'), own = ownClasses(a);
    for (const { name } of [...a.attributes]) {
      if (!b.hasAttribute(name) && !(inSidebar && (name === 'data-tooltip' || name === 'aria-label')) && !(name === 'class' && own.length)) a.removeAttribute(name);
    }
    for (const { name, value } of [...b.attributes]) {
      const v = name === 'class' ? [value, ...own.filter((c) => a.classList.contains(c) && !b.classList.contains(c))].join(' ') : value;
      if (a.getAttribute(name) !== v) a.setAttribute(name, v);
    }
  };
  // `before` is what the html said about the field on the previous drawing
  const fieldState = (f) => (f.nodeName === 'SELECT' ? [...f.options].findIndex((o) => o.defaultSelected)
    : f.type === 'checkbox' || f.type === 'radio' ? f.defaultChecked : f.defaultValue);
  const field = (a, b, before) => {
    if (a === active && before === fieldState(b)) return;
    if (a.nodeName === 'SELECT') {
      const i = fieldState(b), v = i < 0 ? (a.size > 1 || a.multiple ? -1 : 0) : i;
      if (a.multiple) [...a.options].forEach((o) => { o.selected = o.defaultSelected; }); else if (a.selectedIndex !== v) a.selectedIndex = v;
    } else if (a.type === 'checkbox' || a.type === 'radio') {
      a.checked = b.defaultChecked; a.indeterminate = false;
    } else if (a.type !== 'file' && a.value !== b.defaultValue) {
      const at = a === active ? [a.selectionStart, a.selectionEnd] : null;
      a.value = b.defaultValue;
      if (at && at[0] != null) try { a.setSelectionRange(...at); } catch { /* types without a text selection */ }
    }
  };
  const children = (a, b) => {
    let na = a.firstChild;
    for (const nb of [...b.childNodes]) {
      while (na && isOwn(na)) na = na.nextSibling;
      const name = nameOf(nb);
      if (na && nameOf(na) !== name) {
        let x = na.nextSibling; while (x && (isOwn(x) || nameOf(x) !== name)) x = x.nextSibling;
        if (!x) { a.insertBefore(fresh(nb), na); continue; }
        a.insertBefore(x, na); na = x;
      }
      if (!na) { a.appendChild(fresh(nb)); continue; }
      const next = na.nextSibling;
      if (nb.nodeType !== 1) { if (na.nodeValue !== nb.nodeValue) na.nodeValue = nb.nodeValue; } else if (na.dataset?.morph !== 'keep') {
        if ((FIELDS[na.nodeName] && na.type !== nb.type) || na.matches(SET_UP)) a.replaceChild(fresh(nb), na);
        else {
          const before = FIELDS[na.nodeName] ? fieldState(na) : null;
          attributes(na, nb);
          if (na.nodeName !== 'TEXTAREA') children(na, nb); else if (na.defaultValue !== nb.defaultValue) na.defaultValue = nb.defaultValue;
          if (FIELDS[na.nodeName]) field(na, nb, before);
        }
      }
      na = next;
    }
    while (na) { const x = na.nextSibling; if (!isOwn(na)) na.remove(); na = x; }
  };
  children(el, source);
  // moving an element takes the focus away from it
  if (active && active !== document.body && active !== document.activeElement && active.isConnected) active.focus({ preventScroll: true });
  el.dispatchEvent(new CustomEvent('grin:morph', { bubbles: true }));
}
Object.assign(Grin, { morph });
}

// ---------- components/popover/popover.js ----------
{
// Grin tooltip, popover and term.
// Tooltip: any element with data-tooltip="text" (usually an icon button that already has the same aria-label).
//   It hides on pointer out, focus out, click and scroll; a page that redraws under the pointer can call hideTip().
// Popover: <button data-popover="id" aria-expanded="false"> opens <div class="popover" id="id" role="dialog" aria-label="…">.
//   Click outside or Esc closes it; focus goes back to the button. The .term and .help-button use the same hook.
const GAP = 8;
// The visible area excludes the scrollbar (innerWidth includes it, and the panel ended up under it)
function place(el, anchor) {
  const a = anchor.getBoundingClientRect(), r = el.getBoundingClientRect();
  const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  let top = a.bottom + GAP;
  if (top + r.height > vh - GAP && a.top - r.height - GAP > GAP) top = a.top - r.height - GAP;
  const left = Math.min(Math.max(GAP, a.left + a.width / 2 - r.width / 2), vw - r.width - GAP);
  el.style.top = `${Math.round(top)}px`; el.style.left = `${Math.round(left)}px`;
}

let tip;
function showTip(target) {
  if (!tip) { tip = Object.assign(document.createElement('div'), { className: 'tooltip' }); tip.setAttribute('role', 'tooltip'); tip.id = 'grin-tooltip'; document.body.append(tip); }
  tip.textContent = target.dataset.tooltip;
  place(tip, target);
  tip.classList.add('show');
}
const hideTip = () => tip?.classList.remove('show');
document.addEventListener('pointerover', (e) => { const t = e.target.closest?.('[data-tooltip]'); if (t) showTip(t); });
document.addEventListener('pointerout', (e) => { if (e.target.closest?.('[data-tooltip]')) hideTip(); });
document.addEventListener('focusin', (e) => { const t = e.target.closest?.('[data-tooltip]'); if (t && t.matches(':focus-visible')) showTip(t); });
document.addEventListener('focusout', hideTip);
// A click, a scroll or a redraw that removes the element also hides the tooltip
document.addEventListener('pointerdown', hideTip);
window.addEventListener('scroll', hideTip, { passive: true, capture: true });

let open = null;
function close(returnFocus = false) {
  if (!open) return;
  // fades out before hiding (instant with reduced motion)
  const panel = open.panel;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { panel.classList.add('closing'); setTimeout(() => panel.classList.remove('closing'), 140); }
  panel.classList.remove('open');
  open.button.setAttribute('aria-expanded', 'false');
  if (returnFocus) open.button.focus();
  open = null;
}
document.addEventListener('click', (e) => {
  const button = e.target.closest?.('[data-popover]');
  if (button) {
    const panel = document.getElementById(button.dataset.popover);
    const same = open?.button === button;
    close();
    if (same || !panel) return;
    panel.classList.add('open'); button.setAttribute('aria-expanded', 'true');
    delete panel.dataset.moved;
    place(panel, button);
    open = { panel, button };
    hideTip();
    return;
  }
  // a click outside closes the panel, and so does choosing an item of a menu inside it (help panel)
  if (open && (!open.panel.contains(e.target) || e.target.closest('.menu-item'))) close();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hideTip(); close(true); } });
addEventListener('scroll', () => { if (open && !('moved' in open.panel.dataset)) place(open.panel, open.button); }, true);
addEventListener('resize', () => { if (open && !('moved' in open.panel.dataset)) place(open.panel, open.button); });

/* Movable panel: a .popover with data-draggable moves by its title (.popover-title), so the person can see what is
   under it without closing it. The panel stays inside the window. After a move it gets data-moved (popover.js stops
   placing it next to its button) and fires "grin:moved" with { x, y }, so a tool that redraws the panel can keep the
   position. Buttons inside the title still work as buttons. */
document.addEventListener('pointerdown', (e) => {
  const handle = e.target.closest?.('.popover[data-draggable] .popover-title');
  if (!handle || e.button !== 0 || e.target.closest('button, a, input, select')) return;
  const panel = handle.closest('.popover'), r = panel.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
  e.preventDefault();
  panel.classList.add('dragging');
  const move = (ev) => {
    const x = Math.round(Math.min(Math.max(8, ev.clientX - dx), innerWidth - r.width - 8));
    const y = Math.round(Math.min(Math.max(8, ev.clientY - dy), innerHeight - 48));
    panel.style.left = x + 'px'; panel.style.top = y + 'px'; panel.dataset.moved = '';
  };
  const up = () => {
    removeEventListener('pointermove', move); removeEventListener('pointerup', up);
    panel.classList.remove('dragging');
    if ('moved' in panel.dataset) panel.dispatchEvent(new CustomEvent('grin:moved', { bubbles: true, detail: { x: parseInt(panel.style.left, 10), y: parseInt(panel.style.top, 10) } }));
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up);
});
Object.assign(Grin, { hideTip });
}

// ---------- components/slider/slider.js ----------
{
// Grin slider. For every input.slider: paints the filled part of the track (--fill), writes the value in the
// <output for="id"> next to it (data-format="percent" adds %) and marks the matching tick in .slider-ticks (data-value).
// Stepped slider: data-stops="100,112.5,125". The thumb follows the pointer freely while dragging (smooth, no jumps);
// on release it glides to the nearest stop. Arrow keys jump from stop to stop. The value read on "change" is
// always a stop: use nearestStop(el) or read el.value after the change event.
const stopsOf = (el) => (el.dataset.stops ? el.dataset.stops.split(',').map(Number) : null);
const nearestStop = (el, v = +el.value) => {
  const stops = stopsOf(el);
  return stops ? stops.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)) : v;
};
const fmt = (v, out) => `${String(Math.round(v * 10) / 10).replace('.', ',')}${out?.dataset.format === 'percent' ? '%' : ''}`;

function paint(el, v = +el.value) {
  const min = +el.min || 0, max = +el.max || 100;
  el.style.setProperty('--fill', `${((v - min) / (max - min)) * 100}%`);
  const field = el.closest('.slider-field');
  const shown = nearestStop(el, v);
  const out = field?.querySelector(`output[for="${el.id}"]`);
  if (out) out.textContent = fmt(shown, out);
  field?.querySelectorAll('.slider-ticks [data-value]').forEach((t) => t.setAttribute('aria-current', String(+t.dataset.value === shown)));
}

// Glide to a value in 180 ms (or jump, with reduced motion)
function glide(el, to) {
  const from = +el.value;
  if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.value = to; paint(el); return; }
  const t0 = performance.now(), dur = 180;
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
    const v = from + (to - from) * e;
    el.value = v; paint(el, v);
    if (k < 1) requestAnimationFrame(step); else { el.value = to; paint(el); }
  };
  requestAnimationFrame(step);
}

// Stepped sliders need step="any" to move freely; set it in the markup, this is only the fallback
const paintSliders = (root = document) => root.querySelectorAll('input.slider').forEach((el) => {
  if (stopsOf(el)) el.step = 'any';
  paint(el);
});
document.addEventListener('input', (e) => { if (e.target.matches?.('input.slider')) paint(e.target); });
// Capture phase: the snap happens before any other "change" listener reads the value
document.addEventListener('change', (e) => {
  const el = e.target;
  if (!el.matches?.('input.slider')) return;
  if (stopsOf(el)) { const to = nearestStop(el); glide(el, to); el.value = to; } else paint(el);
}, true);
document.addEventListener('keydown', (e) => {
  const el = e.target;
  if (!el.matches?.('input.slider[data-stops]') || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  const stops = stopsOf(el), i = stops.indexOf(nearestStop(el));
  const next = { Home: 0, End: stops.length - 1 }[e.key] ?? Math.max(0, Math.min(stops.length - 1, i + (['ArrowRight', 'ArrowUp'].includes(e.key) ? 1 : -1)));
  glide(el, stops[next]);
  el.value = stops[next];
  el.dispatchEvent(new Event('change', { bubbles: true }));
});
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => paintSliders(), { once: true }); else paintSliders();
Object.assign(Grin, { nearestStop, paintSliders });
}

// ---------- components/sidebar/sidebar.js ----------
{
// Grin sidebar: collapse to icons and expand again.
// Markup: <div class="app"><nav class="sidebar">…</nav>…</div>. The script adds a round toggle on the sidebar edge
// (or uses any [data-sidebar-toggle] button), remembers the choice (localStorage "grin-sidebar"), and collapses on its
// own below 1100 px when the person never chose. Collapsed, each item shows its name as a tooltip (popover.js).
// On phones (760 px and below) it becomes a drawer opened by a menu button at the top left; choosing an item closes it.
// A tool that redraws the sidebar (or the whole .app) with a script keeps all of this: the script watches the page,
// puts the toggle and the menu button back when they are gone, and applies the current state to the new sidebar.
// The tool does not set .collapsed itself.

const { icon } = Grin;
const KEY = 'grin-sidebar';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode */ } };

const bar = () => document.querySelector('.app > .sidebar');
const phone = () => matchMedia('(max-width: 760px)').matches; // there the sidebar is a strip or a drawer, never icons only
const wanted = () => (read() ? read() === 'collapsed' : matchMedia('(max-width: 1100px)').matches);
let menuOpen = false;

function apply() {
  const sidebar = bar(); if (!sidebar) return;
  const collapsed = wanted() && !phone();
  // collapsed → expanded: names stay hidden while the width grows (.expanding in sidebar.css)
  if (!collapsed && sidebar.classList.contains('collapsed') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ms = (n) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)) || 0;
    sidebar.classList.add('expanding');
    clearTimeout(sidebar._grinExpand);
    sidebar._grinExpand = setTimeout(() => sidebar.classList.remove('expanding'), ms('--dur-slow') + ms('--dur') + 40);
  }
  if (collapsed) sidebar.classList.remove('expanding');
  sidebar.classList.toggle('collapsed', collapsed);
  sidebar.classList.toggle('open', menuOpen);
  sidebar.closest('.app')?.classList.toggle('sidebar-collapsed', collapsed);
  sidebar.querySelectorAll('.nav-item, .account, .sidebar-action').forEach((el) => {
    const name = el.querySelector('.label, b, span')?.textContent.trim() || el.getAttribute('aria-label');
    if (collapsed && name) { el.dataset.tooltip = name; if (!el.textContent.trim() || el.querySelector('.label')) el.setAttribute('aria-label', name); } else delete el.dataset.tooltip;
  });
  document.querySelectorAll('.sidebar-toggle, [data-sidebar-toggle]').forEach((b) => {
    b.setAttribute('aria-expanded', String(!collapsed));
    b.setAttribute('aria-label', collapsed ? 'Expandir barra lateral' : 'Recolher barra lateral');
    const label = b.querySelector('.label'); if (label) label.textContent = collapsed ? 'Expandir barra' : 'Recolher barra';
  });
  const m = document.querySelector('.sidebar-menu-button');
  if (m) { m.setAttribute('aria-expanded', String(menuOpen)); m.setAttribute('aria-label', menuOpen ? 'Fechar menu' : 'Abrir menu'); }
  document.body.classList.toggle('sidebar-open', menuOpen);
}

// Adds the round toggle and, outside the documentation, the phone menu button, when the page does not have them
function addParts() {
  const sidebar = bar(); if (!sidebar) return;
  const id = sidebar.id || (sidebar.id = 'app-sidebar');
  if (!document.querySelector('.sidebar-toggle, [data-sidebar-toggle]')) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'sidebar-toggle' });
    b.innerHTML = icon('chevron-left', 16);
    b.setAttribute('aria-controls', id);
    sidebar.after(b);
  }
  if (!sidebar.matches('[data-docs-nav]') && !document.querySelector('.sidebar-menu-button')) {
    const m = Object.assign(document.createElement('button'), { type: 'button', className: 'sidebar-menu-button' });
    m.innerHTML = icon('sidebar', 20); m.setAttribute('aria-controls', id);
    sidebar.before(m);
  }
}

const openMenu = (on) => { menuOpen = on; apply(); };

// Pages that build their sidebar with a script call initSidebar() after building it
let started = false;
function initSidebar() {
  if (!bar() || started) return;
  started = true;
  addParts(); apply();
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest?.('.sidebar-toggle, [data-sidebar-toggle]')) {
      write(bar()?.classList.contains('collapsed') ? 'expanded' : 'collapsed');
      apply(); return;
    }
    if (t.closest?.('.sidebar-menu-button')) { openMenu(!menuOpen); return; }
    // The drawer closes when the person clicks outside it or chooses a place in it (the small footer buttons, such as theme and Aparência, keep it open)
    if (menuOpen && (!t.closest?.('.sidebar') || t.closest('.sidebar .nav-item:not(.small), .sidebar .account, .sidebar .app-logo'))) openMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) { openMenu(false); document.querySelector('.sidebar-menu-button')?.focus(); }
  });
  matchMedia('(max-width: 1100px)').addEventListener('change', () => { if (!read()) apply(); });
  matchMedia('(max-width: 760px)').addEventListener('change', apply);
  // Redrawn sidebar: only additions inside or of the sidebar, or a removed toggle, call for a new pass.
  // apply() changes attributes only, so it never triggers the observer again.
  const touches = (n) => n.nodeType === 1 && (n.matches('.sidebar, .sidebar-toggle, .sidebar-menu-button') || n.querySelector('.sidebar') || n.closest('.sidebar'));
  let queued = false;
  new MutationObserver((list) => {
    if (queued || !list.some((r) => [...r.addedNodes, ...r.removedNodes].some(touches) || r.target.closest?.('.sidebar'))) return;
    queued = true;
    queueMicrotask(() => { queued = false; addParts(); apply(); });
  }).observe(document.body, { childList: true, subtree: true });
}
// data-sidebar="manual" on the sidebar turns off the automatic start: the page calls initSidebar() (Grin.initSidebar() in dist/grin.js) when it is ready
// A sidebar drawn by a script after the page loads starts as soon as it appears.
const auto = () => {
  if (document.querySelector('[data-docs-nav], .sidebar[data-sidebar="manual"]')) return;
  if (bar()) { initSidebar(); return; }
  const wait = new MutationObserver(() => { if (!bar()) return; wait.disconnect(); if (!document.querySelector('.sidebar[data-sidebar="manual"]')) initSidebar(); });
  wait.observe(document.body, { childList: true, subtree: true });
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto, { once: true }); else auto();
Object.assign(Grin, { initSidebar });
}

// ---------- components/dialog/dialog.js ----------
{
// Grin dialog and drawer behavior, for any <dialog class="dialog|drawer">.
// [data-open="id"] opens it as modal, [data-close] closes the dialog it is in. Esc and a click on the backdrop also close.
// Closing has an exit animation too: the dialog shrinks and fades, the drawer slides back out; then the dialog closes.
const { reducedMotion } = Grin;
function closeDialog(dlg) {
  if (!dlg || !dlg.open || dlg.classList.contains('closing')) return;
  if (reducedMotion()) { dlg.close(); return; }
  dlg.classList.add('closing');
  setTimeout(() => { dlg.classList.remove('closing'); dlg.close(); }, 180);
}

document.addEventListener('click', (e) => {
  const opener = e.target.closest?.('[data-open]');
  if (opener) { document.getElementById(opener.dataset.open)?.showModal(); return; }
  const closer = e.target.closest?.('[data-close]');
  if (closer) { closeDialog(closer.closest('dialog')); return; }
  if (e.target.tagName === 'DIALOG') closeDialog(e.target); // click on the backdrop
});
// Esc: the browser closes at once; Grin animates first
document.addEventListener('cancel', (e) => {
  const d = e.target;
  if (d.tagName === 'DIALOG' && (d.classList.contains('dialog') || d.classList.contains('drawer'))) { e.preventDefault(); closeDialog(d); }
}, true);
Object.assign(Grin, { closeDialog });
}

// ---------- components/tabs/tabs.js ----------
{
// Grin tabs. Markup: [role=tablist] > button[role=tab][aria-controls=id]; panels [role=tabpanel][id].
// Click or Left/Right/Home/End selects a tab and shows its panel. A white piece (.tabs-indicator) slides to the chosen tab.
// Tabs as links (navigation between pages): <nav class="tabs"><a class="tab" href="…" aria-current="page">. No role, no panels;
// the indicator marks the current page.
document.addEventListener('click', (e) => { const tab = e.target.closest?.('[role="tab"]'); if (tab) select(tab); });
document.addEventListener('keydown', (e) => {
  const tab = e.target.closest?.('[role="tab"]');
  if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
  const i = tabs.indexOf(tab);
  const next = { ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length], ArrowRight: tabs[(i + 1) % tabs.length], Home: tabs[0], End: tabs.at(-1) }[e.key];
  e.preventDefault(); select(next); next.focus();
});
function select(tab) {
  const list = tab.closest('[role="tablist"]');
  for (const t of list.querySelectorAll('[role="tab"]')) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    if (panel) panel.hidden = !on;
  }
  place(list);
}
const sizes = typeof ResizeObserver === 'function' ? new ResizeObserver((all) => all.forEach((e) => place(e.target))) : null;
function place(list) {
  const on = list.querySelector('[role="tab"][aria-selected="true"], a.tab[aria-current="page"]');
  let bar = list.querySelector('.tabs-indicator');
  if (!on || !list.classList.contains('tabs')) return;
  sizes?.observe(list); // tabs inside a closed dialog or a hidden panel have no size until it opens
  if (!bar) { bar = document.createElement('span'); bar.className = 'tabs-indicator'; bar.setAttribute('aria-hidden', 'true'); list.prepend(bar); list.classList.add('tabs-ready'); }
  bar.style.width = `${on.offsetWidth}px`; bar.style.height = `${on.offsetHeight}px`;
  bar.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`;
}
const placeAll = () => document.querySelectorAll('.tabs').forEach(place);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeAll, { once: true }); else placeAll();
addEventListener('resize', placeAll);
addEventListener('grin:morph', placeAll); // a redraw with morph() may bring tabs or change the chosen one
document.fonts?.ready.then(placeAll);
}

// ---------- components/toast/toast.js ----------
{
// Grin toast. toast('Text', { type: 'ok' | 'crit' | 'warn' | 'info', action: 'Desfazer', onAction: fn, duration: 5000 })
// Creates the .toasts region (role="status") on first use, so screen readers announce each message.
const { icon } = Grin;
const ICON = { ok: 'check-circle', crit: 'alert-circle', warn: 'alert-triangle', info: 'info' };

function toast(text, { type = 'ok', action, onAction, duration = 5000 } = {}) {
  let region = document.querySelector('.toasts');
  if (!region) {
    region = Object.assign(document.createElement('div'), { className: 'toasts' });
    region.setAttribute('role', 'status');
    document.body.append(region);
  }
  // with a modal dialog or drawer open, the region goes to the top layer, above it
  if (region.showPopover && document.querySelector('dialog:modal')) { region.popover = 'manual'; if (region.matches(':popover-open')) region.hidePopover(); region.showPopover(); }
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `${icon(ICON[type] ?? 'info')}<div class="toast-text"></div>${action ? '<button type="button" class="link"></button>' : ''}<button type="button" class="btn icon xs ghost" aria-label="Fechar aviso">${icon('x', 14)}</button>`;
  el.querySelector('.toast-text').textContent = text;
  // Fades out before leaving; with reduced motion the animation is off, so remove right away
  const close = () => { if (!el.isConnected) return; el.classList.add('leaving'); setTimeout(() => el.remove(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220); };
  if (action) {
    const b = el.querySelector('.link');
    b.textContent = action;
    b.addEventListener('click', () => { onAction?.(); close(); });
  }
  el.querySelector('.btn').addEventListener('click', close);
  region.append(el);
  setTimeout(close, duration);
  return el;
}
Object.assign(Grin, { toast });
}

// ---------- scripts/cache.js ----------
{
// Grin: Limpar cache. Apaga tudo o que a ferramenta guardou neste navegador e recarrega com um endereço novo (?r=...),
// que o navegador não tem guardado: a cópia da página (Cache Storage e service workers) e os dados da ferramenta,
// inclusive os salvos.
// Várias ferramentas podem dividir o mesmo endereço de origem (por exemplo, um usuário do GitHub Pages), e com ele o
// mesmo localStorage. Por isso a ferramenta declara o que é dela, e só isso sai:
//   <meta name="grin-storage" content="chave-exata prefixo.* idb:nome-do-banco">
// Chave exata, prefixo terminado em * (localStorage e sessionStorage) ou banco IndexedDB com idb:. As preferências do
// Grin (tema, contraste, densidade, fonte, barra lateral) valem para todas as ferramentas da origem e ficam.
// Antes de apagar, o evento 'grin:clear-cache-check' pede à ferramenta o que há de salvo: ela acrescenta textos em
// e.detail.saved (por exemplo, '3 empresas'). Com algum texto, um diálogo pede confirmação. Depois, o evento
// 'grin:clear-cache' avisa a ferramenta, que pode apagar o que a declaração não cobre.
// Markup: um botão com [data-clear-cache], na seção Sobre da página de Ajuda. Depois de recarregar, o ?r= sai do endereço e um toast confirma.
const { toast } = Grin;
const { closeDialog } = Grin;
const { paintIcons } = Grin;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const joinPt = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]);

// o que a ferramenta declarou como dela
function toolStorage() {
  const m = document.querySelector('meta[name="grin-storage"]');
  const items = (m?.content || '').split(/\s+/).filter(Boolean);
  return { keys: items.filter((x) => !x.startsWith('idb:') && !x.endsWith('*')), prefixes: items.filter((x) => x.endsWith('*')).map((x) => x.slice(0, -1)), dbs: items.filter((x) => x.startsWith('idb:')).map((x) => x.slice(4)) };
}

function eraseToolData() {
  const { keys, prefixes, dbs } = toolStorage();
  for (const st of [window.localStorage, window.sessionStorage]) {
    try {
      const all = []; for (let i = 0; i < st.length; i++) all.push(st.key(i));
      for (const k of all) if (keys.includes(k) || prefixes.some((p) => k.startsWith(p))) st.removeItem(k);
    } catch (e) { /* sem acesso ao armazenamento */ }
  }
  return Promise.all(dbs.map((n) => new Promise((ok) => { try { const r = indexedDB.deleteDatabase(n); r.onsuccess = r.onerror = r.onblocked = () => ok(); } catch (e) { ok(); } })));
}

// diálogo do Grin: o título e o botão destrutivo dizem o que sai; o foco começa em Cancelar
function confirmErase(saved) {
  return new Promise((resolve) => {
    const dlg = document.createElement('dialog');
    dlg.className = 'dialog'; dlg.id = 'grin-clear-cache'; dlg.setAttribute('aria-labelledby', 'grin-clear-cache-title');
    dlg.innerHTML = `<div class="dialog-header"><h2 id="grin-clear-cache-title">Limpar cache e apagar os dados salvos?</h2><button type="button" class="btn icon ghost xs" aria-label="Fechar" data-close><i data-icon="x"></i></button></div>
      <div class="dialog-body"><p>Também são apagados os dados salvos neste navegador (${esc(joinPt(saved))}). A ação não pode ser desfeita.</p></div>
      <div class="dialog-footer"><button type="button" class="btn" data-close autofocus>Cancelar</button><button type="button" class="btn danger" data-grin-erase>Apagar tudo</button></div>`;
    let yes = false;
    dlg.addEventListener('click', (e) => { if (e.target.closest('[data-grin-erase]')) { yes = true; closeDialog(dlg); } });
    dlg.addEventListener('close', () => { dlg.remove(); resolve(yes); });
    document.body.appendChild(dlg);
    paintIcons(dlg);
    dlg.showModal();
  });
}

function clearCache() { return (async () => {
  const check = { saved: [] };
  try { document.dispatchEvent(new CustomEvent('grin:clear-cache-check', { detail: check })); } catch (e) { /* ouvinte da ferramenta falhou: segue sem a lista */ }
  const saved = check.saved.filter(Boolean);
  if (saved.length && !(await confirmErase(saved))) return false;
  await eraseToolData();
  try { document.dispatchEvent(new CustomEvent('grin:clear-cache')); } catch (e) { /* ouvinte da ferramenta falhou: recarrega mesmo assim */ }
  try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) { /* sem Cache Storage */ }
  try { if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { /* sem service worker */ }
  const u = new URL(location.href); u.searchParams.set('r', Date.now().toString(36));
  location.replace(u.toString());
  return true;
})(); }

document.addEventListener('click', (e) => { if (e.target.closest?.('[data-clear-cache]')) { e.preventDefault(); clearCache(); } });

if (new URLSearchParams(location.search).has('r')) {
  const u = new URL(location.href); u.searchParams.delete('r');
  history.replaceState(null, '', u.pathname + u.search + u.hash);
  setTimeout(() => toast('Cache limpo.'), 300);
}
Object.assign(Grin, { toolStorage, clearCache });
}

// ---------- components/accordion/accordion.js ----------
{
// Grin accordion and disclosure: animate opening and closing in every browser. Markup: .accordion > details > summary
// + .accordion-body, or details.disclosure > summary + one content element.
// Opening: the panel grows from 0 to its height while its content fades in and rises 4 px; closing does the reverse.
// The chevron turns at the same time (CSS). Without this script the <details> still opens and closes, just without motion.
// details with the same name="" stay exclusive: opening one closes the other with the same animation.
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const DUR = 240, EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const running = new WeakMap();

// The whole <details> is animated (from the summary's height to summary + panel and back), not the panel itself:
// the panel has padding, so animating it to 0 left a 20 px jump at the end of every close.
function animate(details, open) {
  const summary = details.querySelector(':scope > summary');
  const body = details.querySelector(':scope > .accordion-body') || details.querySelector(':scope > :not(summary)');
  if (!summary || !body || reduce()) { details.open = open; return; }
  const current = running.get(details);
  const from = details.getBoundingClientRect().height; // where it is now, even in the middle of another animation
  current?.forEach((a) => a.cancel());
  if (open) details.open = true;
  const to = open ? summary.offsetHeight + body.offsetHeight : summary.offsetHeight;
  details.style.overflow = 'hidden';
  const size = details.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: DUR, easing: EASE });
  const fade = body.animate(
    [{ opacity: open ? 0 : 1, transform: `translateY(${open ? -4 : 0}px)` }, { opacity: open ? 1 : 0, transform: `translateY(${open ? 0 : -4}px)` }],
    { duration: DUR, easing: EASE, fill: 'forwards' },
  );
  running.set(details, [size, fade]);
  size.onfinish = () => {
    details.style.overflow = '';
    running.delete(details);
    if (!open) details.open = false;
    fade.cancel(); // drop the end state so the next opening starts clean
  };
}

document.addEventListener('click', (e) => {
  const summary = e.target.closest?.('.accordion summary, details.disclosure > summary');
  if (!summary) return;
  const details = summary.parentElement;
  e.preventDefault();
  // Open and not closing → close; closed, or in the middle of closing → open
  const opening = !details.open || details.dataset.closing === '1';
  details.dataset.closing = opening ? '' : '1';
  if (opening && details.name) {
    (details.closest('.accordion') || details.parentElement)?.querySelectorAll(`details[name="${CSS.escape(details.name)}"][open]`).forEach((d) => {
      if (d !== details && d.dataset.closing !== '1') { d.dataset.closing = '1'; animate(d, false); }
    });
  }
  animate(details, opening);
});
}

// ---------- components/appearance/appearance.js ----------
{
// Grin appearance panel (also: acessibilidade, preferências de tela, settings). The same four controls in every tool:
// theme, high contrast, density and font size. Markup: an empty <div class="popover appearance" id="…" data-appearance>
// opened by a button with data-popover="…" (popover.js). This script fills it; theme.js and slider.js make it work.
// Every tool built with Grin has this panel on every screen, in the top bar or in the sidebar footer next to the theme button.
const { paintSliders } = Grin;
const { sync } = Grin;
let n = 0;
function mountAppearance(root = document) {
  root.querySelectorAll('[data-appearance]:not([data-ready])').forEach((panel) => {
    const k = `grin-ap${n++}`;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Aparência');
    panel.innerHTML = `<span class="popover-title">Aparência</span>
      <div class="field"><label class="field-label" for="${k}-theme">Tema</label><select class="select" id="${k}-theme" data-theme-select><option value="system">Do sistema</option><option value="light">Claro</option><option value="dark">Escuro</option></select></div>
      <label class="switch"><input type="checkbox" role="switch" data-contrast-toggle>Alto contraste</label>
      <div class="field"><span class="field-label" id="${k}-dl">Densidade</span><div class="segmented" role="radiogroup" aria-labelledby="${k}-dl">
        <label><input type="radio" name="${k}-density" value="compact" data-set-density><span>Compacta</span></label>
        <label><input type="radio" name="${k}-density" value="comfortable" data-set-density><span>Confortável</span></label>
      </div></div>
      <div class="slider-field">
        <div class="slider-head"><label class="field-label" for="${k}-scale">Tamanho da fonte</label><output for="${k}-scale" data-format="percent">100%</output></div>
        <div class="slider-row"><span class="slider-end small" aria-hidden="true">A</span><input class="slider" type="range" id="${k}-scale" min="100" max="125" step="any" data-stops="100,112.5,125" value="100" data-set-scale><span class="slider-end large" aria-hidden="true">A</span></div>
        <div class="slider-ticks" aria-hidden="true"><span data-value="100">100%</span><span data-value="112.5">112,5%</span><span data-value="125">125%</span></div>
      </div>`;
    panel.dataset.ready = '';
  });
  sync();
  paintSliders(root);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mountAppearance(), { once: true }); else mountAppearance();
Object.assign(Grin, { mountAppearance });
}

// ---------- components/combobox/combobox.js ----------
{
// Grin combobox. Markup: .combobox[.multiple] > .combobox-control > input.combobox-input[aria-controls=list-id]
// and ul.combobox-list#list-id > li.combobox-option[data-value] (optional <small> second line, li.combobox-group titles).
// Typing filters and highlights; arrows move; Enter picks; Esc closes. In .multiple each pick becomes a tag, and
// Backspace on an empty field removes the last tag. A hidden input[name] (optional) receives the value(s), comma-separated.
// Select (no typing): add readonly to the input. The list opens on click, Enter or the arrows, and the field shows the choice.
// Create: with data-create on .combobox, a typed text that matches no option adds a last option "Criar “texto”"
// (the attribute value replaces "Criar"). Picking it fires grin:create with detail.text and selects nothing; the page creates the record.
// Motion: the list scales in and fades out; tags spring in and shrink out. All of it is off with reduced motion.
const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function setup(box) {
  box.dataset.grinCombobox = '1'; // morph() replaces a combobox that was set up instead of comparing it
  const input = box.querySelector('.combobox-input'), list = box.querySelector('.combobox-list');
  const control = box.querySelector('.combobox-control'), hidden = box.querySelector('input[type="hidden"]');
  const multiple = box.classList.contains('multiple');
  const options = [...list.querySelectorAll('.combobox-option')];
  // The label (everything before <small>) goes into its own span, so highlighting never touches the second line
  options.forEach((o, i) => {
    o.id ||= `${list.id}-o${i}`; o.setAttribute('role', 'option');
    const span = document.createElement('span'); span.className = 'combobox-label';
    const icon = o.querySelector(':scope > .combobox-icon');
    [...o.childNodes].filter((n) => n !== icon && n.nodeName !== 'SMALL').forEach((n) => span.append(n));
    o.insertBefore(span, o.querySelector(':scope > small')); o.dataset.label = span.textContent.trim();
    if (icon) o.classList.add('has-icon');
  });
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false');
  list.setAttribute('role', 'listbox'); if (multiple) list.setAttribute('aria-multiselectable', 'true');
  let active = -1;
  const createLabel = box.dataset.create === '' ? 'Criar' : box.dataset.create; let createEl = null;
  const visible = () => [...options.filter((o) => !o.hidden), ...(createEl ? [createEl] : [])];
  const chosen = () => options.filter((o) => o.getAttribute('aria-selected') === 'true');
  const sync = () => {
    if (hidden) hidden.value = chosen().map((o) => o.dataset.value).join(',');
    if (!multiple && chosen()[0]) {
      input.value = chosen()[0].dataset.label;
      // the chosen option's icon also shows in the field
      control.querySelector(':scope > .combobox-icon')?.remove();
      const ic = chosen()[0].querySelector(':scope > .combobox-icon');
      if (ic) control.prepend(ic.cloneNode(true));
    }
    if (multiple) {
      control.querySelectorAll('.combobox-tag').forEach((t) => t.remove());
      chosen().forEach((o) => input.insertAdjacentHTML('beforebegin', `<span class="combobox-tag" data-value="${esc(o.dataset.value)}">${esc(o.dataset.label)}<button type="button" aria-label="Remover ${esc(o.dataset.label)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></span>`));
    }
  };
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const readonly = input.readOnly;
  if (readonly) box.classList.add('listbox');
  let closeTimer;
  const open = (on) => {
    if (on === box.classList.contains('open')) return;
    clearTimeout(closeTimer);
    input.setAttribute('aria-expanded', String(on));
    if (on) { box.classList.remove('closing'); box.classList.add('open'); return; }
    active = -1; input.removeAttribute('aria-activedescendant');
    box.classList.remove('open');
    if (!reduce()) { box.classList.add('closing'); closeTimer = setTimeout(() => box.classList.remove('closing'), 140); }
  };
  // A tag shrinks out before the choice is removed
  const removeTag = (o) => {
    const tag = [...control.querySelectorAll('.combobox-tag')].find((t) => t.dataset.value === o.dataset.value);
    if (!tag || reduce()) { pick(o); return; }
    tag.classList.add('leaving');
    setTimeout(() => pick(o), 140);
  };
  const filter = () => {
    const q = fold(input.value.trim());
    options.forEach((o) => {
      const hit = !q || fold(o.textContent).includes(q);
      o.hidden = !hit;
      const label = o.dataset.label, i = fold(label).indexOf(q);
      o.querySelector('.combobox-label').innerHTML = q && i >= 0 ? `${esc(label.slice(0, i))}<mark>${esc(label.slice(i, i + q.length))}</mark>${esc(label.slice(i + q.length))}` : esc(label);
    });
    list.querySelectorAll('.combobox-group').forEach((g) => { let n = g.nextElementSibling, any = false; while (n && !n.classList.contains('combobox-group')) { any ||= !n.hidden; n = n.nextElementSibling; } g.hidden = !any; });
    const typed = input.value.trim();
    if (createLabel != null && typed && !options.some((o) => fold(o.dataset.label) === fold(typed))) {
      if (!createEl) { createEl = document.createElement('li'); createEl.className = 'combobox-option combobox-create'; createEl.id = `${list.id}-create`; createEl.setAttribute('role', 'option'); list.append(createEl); }
      createEl.textContent = `${createLabel} “${typed}”`; createEl.dataset.text = typed;
    } else { createEl?.remove(); createEl = null; }
    let empty = list.querySelector('.combobox-empty');
    if (!visible().length) { if (!empty) list.insertAdjacentHTML('beforeend', '<li class="combobox-empty">Nenhuma opção encontrada.</li>'); } else empty?.remove();
    move(visible().length ? 0 : -1, true);
  };
  const move = (i, absolute) => {
    const v = visible(); if (!v.length) return;
    active = absolute ? i : Math.max(0, Math.min(v.length - 1, active + i));
    [...options, ...(createEl ? [createEl] : [])].forEach((o) => o.classList.toggle('active', o === v[active]));
    if (v[active]) { input.setAttribute('aria-activedescendant', v[active].id); v[active].scrollIntoView({ block: 'nearest' }); }
  };
  const pick = (o) => {
    if (o === createEl) { const text = o.dataset.text; open(false); box.dispatchEvent(new CustomEvent('grin:create', { bubbles: true, detail: { text } })); return; }
    if (multiple) o.setAttribute('aria-selected', String(o.getAttribute('aria-selected') !== 'true'));
    else { options.forEach((x) => x.setAttribute('aria-selected', String(x === o))); input.value = o.dataset.label; open(false); }
    if (multiple) { input.value = ''; filter(); }
    sync(); box.dispatchEvent(new CustomEvent('grin:change', { bubbles: true, detail: chosen().map((x) => x.dataset.value) }));
  };
  input.addEventListener('focus', () => { if (!readonly) { open(true); filter(); } });
  input.addEventListener('input', () => { open(true); filter(); });
  if (readonly) input.addEventListener('click', () => { const on = !box.classList.contains('open'); open(on); if (on) move(Math.max(0, visible().indexOf(chosen()[0])), true); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); open(true); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && box.classList.contains('open')) { e.preventDefault(); const o = visible()[active]; if (o) pick(o); }
    else if (e.key === 'Escape') open(false);
    else if (e.key === 'Backspace' && multiple && !input.value) { const last = chosen().at(-1); if (last) removeTag(last); }
    else if (readonly && (e.key === ' ' || (e.key === 'Enter' && !box.classList.contains('open')))) { e.preventDefault(); open(true); move(Math.max(0, visible().indexOf(chosen()[0])), true); }
  });
  list.addEventListener('mousedown', (e) => { const o = e.target.closest?.('.combobox-option'); if (o) { e.preventDefault(); pick(o); } });
  control.addEventListener('click', (e) => {
    const rm = e.target.closest?.('.combobox-tag button');
    if (rm) { const o = options.find((x) => x.dataset.value === rm.parentElement.dataset.value); if (o) removeTag(o); return; }
    if (!readonly) input.focus();
  });
  document.addEventListener('click', (e) => { if (!box.contains(e.target)) open(false); });
  sync();
}
// After DOMContentLoaded, so code samples read the original markup first
const start = () => document.querySelectorAll('.combobox').forEach(setup);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
}

// ---------- components/dropzone/dropzone.js ----------
{
// Grin dropzone. Markup: <label class="dropzone"> … <input type="file" accept=".csv,.xlsx"> … </label>.
// Marks .over while a file is dragged on top and fires "grin:files" with the File list (from drop or from the picker).
document.querySelectorAll('.dropzone').forEach((zone) => {
  const input = zone.querySelector('input[type="file"]');
  const send = (files) => { if (files?.length) zone.dispatchEvent(new CustomEvent('grin:files', { bubbles: true, detail: [...files] })); };
  ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); zone.classList.add('over'); }));
  ['dragleave', 'dragend'].forEach((t) => zone.addEventListener(t, (e) => { if (!zone.contains(e.relatedTarget)) zone.classList.remove('over'); }));
  zone.addEventListener('drop', (e) => { e.preventDefault(); zone.classList.remove('over'); send(e.dataTransfer.files); });
  input?.addEventListener('change', () => send(input.files));
});
}

// ---------- components/glossary/glossary.js ----------
{
// Grin glossary. Markup: .glossary > .letter-index (buttons with data-letter, plus one with data-letter="" for all)
// and .glossary-group[data-letter] > .glossary-item. Optional search: <input data-glossary-search>.
document.querySelectorAll('.glossary').forEach((g) => {
  const groups = [...g.querySelectorAll('.glossary-group')];
  const search = g.querySelector('[data-glossary-search]');
  let letter = '';
  const apply = () => {
    const q = (search?.value ?? '').trim().toLowerCase();
    for (const grp of groups) {
      let any = false;
      for (const item of grp.querySelectorAll('.glossary-item')) {
        const show = (!letter || grp.dataset.letter === letter) && (!q || item.textContent.toLowerCase().includes(q));
        item.hidden = !show; any ||= show;
      }
      grp.hidden = !any;
    }
    g.querySelectorAll('.letter-index button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.letter === letter)));
  };
  g.querySelectorAll('.letter-index button').forEach((b) => {
    if (b.dataset.letter && !groups.some((grp) => grp.dataset.letter === b.dataset.letter)) b.disabled = true;
    b.addEventListener('click', () => { letter = b.dataset.letter; apply(); });
  });
  search?.addEventListener('input', apply);
  apply();
});
}

// ---------- components/toc/toc.js ----------
{
// Grin table of contents. Marks with aria-current="true" the link of the section being read.
// Markup: <nav class="toc" aria-label="Nesta página"><a href="#id">…</a></nav>; the sections need those ids.
document.querySelectorAll('.toc').forEach((toc) => {
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
  const mark = (id) => links.forEach((a) => a.setAttribute('aria-current', String(a.hash.slice(1) === id)));
  const io = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible[0]) mark(visible[0].target.id);
  }, { rootMargin: '0px 0px -70% 0px' });
  sections.forEach((s) => io.observe(s));
  if (sections[0]) mark(sections[0].id);
});
}

// ---------- components/tour/tour.js ----------
{
// Grin tour. startTour(steps, { onEnd }) → { end, go, target }
// Each step: { title, text, target, action, click, done }. text can be a list of paragraphs.
//   target: selector, function returning an element, or a list of them in order of preference; none = card in the center.
//   action: what the person does on the screen ("Clique em Empresas"). With it, the step can wait:
//   click: true waits for a click on the target, which goes on to the page; done: () => true when the task is done.
//   A finished task shows a done message and turns Próximo on; the person moves on.
// A first step without target is the welcome: a larger card in the center, also on a phone, that is not counted and offers
//   Começar o tour and Agora não. It can also take mark (the tool's logo, as SVG markup) and list (what the tour covers).
// The tour never changes the screen by itself. Outside the cut-out, clicks are held: the card shakes and says what to do.
// A target in the sidebar opens the sidebar drawer on a phone. On a narrow screen the card is a sheet at the bottom or top.
// The cut-out follows the page while the person works. Arrow keys move, Esc leaves, Tab stays in the card.
const { icon } = Grin;
function startTour(steps, { onEnd } = {}) {
  const intro = !steps[0]?.target && steps.length > 1;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const drawer = () => matchMedia('(max-width: 760px)').matches; // the sidebar becomes a drawer, as in sidebar.js
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const visible = (el) => !!el && el.isConnected && el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0;
  const list = (s) => (s.target == null ? [] : [].concat(s.target));
  const resolve = (t) => (typeof t === 'function' ? t() : document.querySelector(t));
  const find = (s) => { for (const t of list(s)) { const el = resolve(t); if (visible(el)) return el; } return null; };
  const inSidebar = (s) => list(s).some((t) => resolve(t)?.closest?.('.sidebar'));
  const sidebarOpen = () => document.body.classList.contains('sidebar-open');
  const toggleSidebar = (open) => { if (sidebarOpen() !== open) document.querySelector('.sidebar-menu-button')?.click(); };

  const root = document.createElement('div');
  root.className = 'tour';
  root.innerHTML = `${['top', 'right', 'bottom', 'left', 'hole'].map((k) => `<div class="tour-block" data-side="${k}"></div>`).join('')}<div class="tour-spot none"></div>
    <section class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-title" aria-describedby="tour-text">
      <div class="tour-top"><span class="tour-count"></span><button type="button" class="btn icon xs ghost" data-tour="end" aria-label="Sair do tour">${icon('x', 16)}</button></div>
      <div class="progress sm" aria-hidden="true"><i></i></div>
      <div class="tour-mark" aria-hidden="true" hidden></div>
      <h2 id="tour-title" tabindex="-1"></h2><div id="tour-text" class="tour-text"></div>
      <ul class="tour-list" hidden></ul>
      <p class="tour-action" hidden></p>
      <div class="tour-msg" aria-live="polite"><div><p></p></div></div>
      <div class="tour-actions"><button type="button" class="link" data-tour="skip"></button><span class="spacer"></span>
        <button type="button" class="btn xs" data-tour="prev">${icon('arrow-left', 16)}Voltar</button><button type="button" class="btn xs" data-tour="retry" hidden>Tentar de novo</button><button type="button" class="btn xs primary" data-tour="next"></button></div>
    </section>`;
  document.body.append(root);
  document.body.classList.add('tour-open');
  const $ = (s) => root.querySelector(s);
  const spot = $('.tour-spot'), card = $('.tour-card'), before = document.activeElement;
  const T = { i: 0, seq: 0, el: null, side: null, done: false, menu: false, timer: 0, msgTimer: 0, frame: 0 };
  const live = (seq) => T.seq === seq && root.isConnected;
  const waiting = () => { const s = steps[T.i]; return !!(s.click || s.done) && !!T.el && !T.done; };

  async function findLater(s, seq) {
    for (let t = 0; t < 3000; t += 80) { if (!live(seq)) return null; const el = find(s); if (el) return el; await wait(80); }
    return null;
  }
  // waits for scrolling and transitions to stop before cutting the target out
  async function settle(el, seq) {
    let last = '', same = 0;
    for (let t = 0; t < 900 && same < 3; t += 16) {
      if (!live(seq)) return;
      await new Promise((r) => requestAnimationFrame(r));
      const r = el.getBoundingClientRect(), k = [r.top, r.left, r.width, r.height].map(Math.round).join();
      same = k === last ? same + 1 : 0; last = k;
    }
  }
  function message(text, tone = 'info') {
    const m = $('.tour-msg'); clearTimeout(T.msgTimer);
    if (!text) { m.classList.remove('show'); return; }
    m.className = `tour-msg show ${tone}`;
    m.querySelector('p').innerHTML = icon(tone === 'crit' ? 'alert-triangle' : tone === 'ok' ? 'check' : 'info', 16);
    m.querySelector('p').append(Object.assign(document.createElement('span'), { textContent: text }));
    if (tone === 'info') T.msgTimer = setTimeout(() => m.classList.remove('show'), 3200);
  }
  function nudge() {
    card.classList.remove('nudge'); void card.offsetWidth; card.classList.add('nudge');
    const a = steps[T.i].action || '';
    message(waiting() ? `O passo continua depois da ação na área destacada: ${a.charAt(0).toLowerCase() + a.slice(1)}.`
      : 'Durante o tour, Próximo e Voltar levam de um passo a outro. Pular o tour libera a tela.');
  }

  function place() {
    const s = steps[T.i], vw = document.documentElement.clientWidth, vh = innerHeight, m = 16, pad = 8;
    if (T.el && !T.el.isConnected) T.el = find(s); // the page may have been redrawn
    let r = T.el ? T.el.getBoundingClientRect() : null;
    // something the person opened (a drawer, a dialog) now covers the target: the cut-out goes away instead of showing a strip through it
    if (r && covered(T.el, r)) r = null;
    const f = r ? { x: r.left - pad, y: r.top - pad, w: r.width + 2 * pad, h: r.height + 2 * pad } : { x: vw / 2, y: vh / 2, w: 0, h: 0 };
    if (r) { const x2 = Math.min(vw - 4, f.x + f.w), y2 = Math.min(vh - 4, f.y + f.h); f.x = Math.max(4, f.x); f.y = Math.max(4, f.y); f.w = Math.max(0, x2 - f.x); f.h = Math.max(0, y2 - f.y); }
    spot.classList.toggle('none', !r); root.classList.toggle('centered', !r);
    Object.assign(spot.style, { left: `${f.x}px`, top: `${f.y}px`, width: `${f.w}px`, height: `${f.h}px` });
    // four strips around the cut-out hold the clicks; the cut-out itself lets clicks through only while the step waits for an action
    const px = (k, x, y, w, h) => Object.assign($(`[data-side="${k}"]`).style, { left: `${x}px`, top: `${y}px`, width: `${Math.max(0, w)}px`, height: `${Math.max(0, h)}px` });
    px('top', 0, 0, vw, f.y); px('bottom', 0, f.y + f.h, vw, vh - f.y - f.h); px('left', 0, f.y, f.x, f.h); px('right', f.x + f.w, f.y, vw - f.x - f.w, f.h);
    if ((s.click || s.done) && r) px('hole', 0, 0, 0, 0); else px('hole', f.x, f.y, f.w, f.h);
    // card: below, above, right or left of the target, where it fits; on a narrow screen, a sheet at the bottom or top
    const sheet = vw < 600 && !card.classList.contains('welcome'); card.classList.toggle('sheet', sheet);
    if (sheet) { card.style.left = `${m}px`; card.style.right = `${m}px`; } else card.style.right = 'auto';
    const cw = card.offsetWidth, ch = card.offsetHeight, clamp = (v, a, b) => Math.min(Math.max(v, a), Math.max(a, b));
    let x, y;
    // the side is chosen once the target is found, and stays fixed for the step
    if (sheet) { if (!T.side && r) T.side = f.y + f.h / 2 > vh / 2 ? 'top' : 'bottom'; x = m; y = T.side === 'top' ? m : vh - ch - m; }
    else if (!r) { x = (vw - cw) / 2; y = (vh - ch) / 2; }
    else if (vh - (f.y + f.h) >= ch + 2 * m) { x = clamp(f.x + f.w / 2 - cw / 2, m, vw - cw - m); y = f.y + f.h + 14; }
    else if (f.y >= ch + 2 * m) { x = clamp(f.x + f.w / 2 - cw / 2, m, vw - cw - m); y = f.y - ch - 14; }
    else if (vw - (f.x + f.w) >= cw + 2 * m) { x = f.x + f.w + 14; y = clamp(f.y + f.h / 2 - ch / 2, m, vh - ch - m); }
    else if (f.x >= cw + 2 * m) { x = f.x - cw - 14; y = clamp(f.y + f.h / 2 - ch / 2, m, vh - ch - m); }
    else { x = vw - cw - m; y = vh - ch - m; }
    card.style.left = `${x}px`; card.style.top = `${y}px`;
  }
  function covered(el, r) {
    const x = Math.min(Math.max(r.left + r.width / 2, 1), innerWidth - 1), y = Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1);
    const top = document.elementsFromPoint(x, y).find((n) => !root.contains(n));
    return !!top && top !== el && !el.contains(top) && !top.contains(el);
  }
  function replace() { cancelAnimationFrame(T.frame); T.frame = requestAnimationFrame(place); }
  // the sheet covers part of a phone screen: scroll so the target sits in the space left
  async function clear(el, seq) {
    if (!card.classList.contains('sheet')) return false;
    const r = el.getBoundingClientRect(), top = parseFloat(card.style.top) || 0, m = 16;
    const d = T.side === 'top' ? Math.min(0, r.top - (top + card.offsetHeight + m)) : Math.max(0, r.bottom - (top - m));
    if (Math.abs(d) < 2) return false;
    scrollBy({ top: d, behavior: reduce() ? 'auto' : 'smooth' });
    await settle(el, seq);
    return live(seq);
  }

  async function show(i) {
    if (i < 0 || i >= steps.length || !root.isConnected) return;
    const s = steps[i], seq = ++T.seq;
    T.i = i; T.el = null; T.side = null; clearInterval(T.timer);
    card.classList.add('swap'); message('');
    if (drawer()) { const want = inSidebar(s); if (want || T.menu) { toggleSidebar(want); T.menu = want; } }
    const el = s.target ? await findLater(s, seq) : null;
    if (!live(seq)) return;
    if (el) { el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: reduce() ? 'auto' : 'smooth' }); await settle(el, seq); if (!live(seq)) return; }
    T.el = el; T.done = !!(s.done && s.done());
    const n = steps.length - (intro ? 1 : 0), k = i + (intro ? 0 : 1), last = i === steps.length - 1, failed = !!s.target && !el;
    $('.tour-count').textContent = intro && i === 0 ? 'Tour guiado' : `Passo ${k} de ${n}`;
    $('.progress i').style.width = `${(intro ? i / (steps.length - 1) : k / n) * 100}%`;
    const welcome = intro && i === 0; card.classList.toggle('welcome', welcome);
    const mark = $('.tour-mark'); mark.hidden = !(welcome && s.mark); mark.innerHTML = welcome && s.mark ? s.mark : '';
    $('#tour-title').textContent = s.title;
    $('#tour-text').replaceChildren(...[].concat(s.text || []).map((t) => Object.assign(document.createElement('p'), { textContent: t })));
    const ul = $('.tour-list'), items = welcome && s.list ? s.list : [];
    ul.hidden = !items.length; ul.replaceChildren(...items.map((t) => { const li = document.createElement('li'); li.innerHTML = icon('check', 16); li.append(t); return li; }));
    const ac = $('.tour-action'); ac.hidden = !(s.action && el); ac.innerHTML = s.action ? icon('pointer', 16) : ''; if (s.action) ac.append(s.action);
    // Voltar only when the previous step is on the screen now: the tour does not undo what the person navigated
    $('[data-tour="prev"]').hidden = i === 0 || (!!steps[i - 1].target && !find(steps[i - 1]));
    $('[data-tour="retry"]').hidden = !failed;
    const next = $('[data-tour="next"]');
    next.classList.toggle('xs', !welcome);
    next.innerHTML = welcome ? `Começar o tour${icon('arrow-right', 16)}` : last ? `${icon('check', 16)}Concluir` : `Próximo${icon('arrow-right', 16)}`;
    next.classList.toggle('waiting', waiting());
    $('[data-tour="skip"]').textContent = intro && i === 0 ? 'Agora não' : 'Pular tour';
    if (failed) message('Não foi possível mostrar esta parte agora. Tentar de novo repete o passo; Próximo segue para o seguinte.', 'crit');
    spot.classList.toggle('pulse', waiting());
    place();
    if (el && await clear(el, seq)) place();
    if (!live(seq)) return;
    // the screen changes while the person works: the cut-out follows it, and a task is checked until it is done
    T.timer = setInterval(() => {
      if (!live(seq)) return;
      replace();
      if (s.done && !T.done && s.done()) finish(seq);
    }, 250);
    requestAnimationFrame(() => {
      if (!live(seq)) return;
      card.classList.remove('swap');
      // in a task, the cursor goes to the first empty field of the highlighted area
      const fields = s.done && el && !T.done ? [...el.querySelectorAll('input:not([type="hidden"]), select, textarea')] : [];
      (fields.find((x) => !x.value) || fields[0] || $('#tour-title')).focus({ preventScroll: true });
    });
  }
  function finish(seq) {
    T.done = true;
    spot.classList.remove('pulse'); $('[data-tour="next"]').classList.remove('waiting');
    message('Feito. Próximo segue para o passo seguinte.', 'ok'); // the tour waits for the person: it never moves on by itself
  }
  function next() { if (T.i >= steps.length - 1) return end(); if (waiting()) return nudge(); show(T.i + 1); }

  function end() {
    if (!root.isConnected || root.classList.contains('leaving')) return;
    T.seq++; clearInterval(T.timer); clearTimeout(T.msgTimer);
    document.removeEventListener('click', onClick, true); document.removeEventListener('keydown', keys, true);
    removeEventListener('resize', replace); removeEventListener('scroll', replace, true);
    if (T.menu) toggleSidebar(false);
    root.classList.add('leaving'); root.classList.remove('show'); document.body.classList.remove('tour-open');
    setTimeout(() => root.remove(), reduce() ? 0 : 220);
    (before?.isConnected ? before : document.body).focus?.({ preventScroll: true });
    onEnd?.();
  }
  // on a click step, the click on the target goes on to the page and marks the step done
  function onClick(e) {
    const s = steps[T.i];
    if (!s.click || !T.el || !T.el.contains(e.target)) return;
    const seq = T.seq; setTimeout(() => { if (live(seq) && !T.done) finish(seq); }, 0);
  }
  function keys(e) {
    if (document.querySelector('dialog[open]:modal, .dialog[open]')) return; // a dialog the person opened keeps its keys
    const s = steps[T.i], field = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
    // a menu the person opened closes with Esc before the tour does
    if (e.key === 'Escape' && document.querySelector('[aria-haspopup][aria-expanded="true"], [data-popover][aria-expanded="true"]')) return;
    if (T.el?.contains(e.target) && s.done && e.key !== 'Escape') return; // in a task, the keyboard belongs to the person inside the target
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return end(); }
    if (e.key === 'ArrowRight' && !field) { e.preventDefault(); return next(); }
    if (e.key === 'ArrowLeft' && !field && T.i > 0 && !$('[data-tour="prev"]').hidden) { e.preventDefault(); return show(T.i - 1); }
    if (e.key === 'Tab') {
      const fs = [...card.querySelectorAll('button:not([hidden])')].filter((x) => x.offsetParent !== null);
      const at = fs.indexOf(document.activeElement);
      if (!card.contains(e.target) || (e.shiftKey && at <= 0) || (!e.shiftKey && at === fs.length - 1)) { e.preventDefault(); fs[e.shiftKey ? fs.length - 1 : 0]?.focus(); }
    }
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-tour]');
    if (b) { e.stopPropagation(); ({ end, skip: end, prev: () => show(T.i - 1), next, retry: () => show(T.i) })[b.dataset.tour](); return; }
    if (e.target.classList.contains('tour-block')) { e.stopPropagation(); nudge(); }
  });
  document.addEventListener('click', onClick, true); document.addEventListener('keydown', keys, true);
  addEventListener('resize', replace); addEventListener('scroll', replace, true);
  root.getBoundingClientRect(); // commit the hidden state so the fade-in runs
  root.classList.add('show'); show(0);
  return { end, go: (i) => show(i), target: () => T.el };
}
Object.assign(Grin, { startTour });
}

// ---------- components/table/table.js ----------
{
// Grin table: sorting and column width, only in tables that ask for it. Markup: table.table[data-sortable] and/or [data-resizable]
// > thead th[data-key] > button (sort) and span.col-resize (width). Tables without these attributes are left to the page.
// Sort: a click sorts by that column and toggles the direction; Shift+click adds the column as the next sort key, toggles it,
// or removes it on the third click. Each sorted th gets aria-sort; with two or more keys, span.sort-order shows the position.
// The table fires grin:sort with detail = [{ key, dir }] in order; the page sorts the rows. With data-sort="local" on the
// table, the script sorts the tbody rows itself by the cell text (numbers in .numeric cells).
// Width: drag span.col-resize, or focus it and press ← or → (16 px; Shift for 64 px). Double-click restores the width.
// The table fires grin:resize with detail = { key, width }. Minimum width: 64 px.
const keyOf = (th) => th.dataset.key || th.textContent.trim();

function readSort(table) {
  return [...table.querySelectorAll('thead th[aria-sort]')]
    .map((th) => ({ th, key: keyOf(th), dir: th.getAttribute('aria-sort') === 'descending' ? 'desc' : 'asc', n: Number(th.dataset.sortOrder || 1) }))
    .sort((a, b) => a.n - b.n);
}

function writeSort(table, list) {
  table.querySelectorAll('thead th').forEach((th) => { th.removeAttribute('aria-sort'); delete th.dataset.sortOrder; th.querySelector('.sort-order')?.remove(); });
  list.forEach((s, i) => {
    s.th.setAttribute('aria-sort', s.dir === 'desc' ? 'descending' : 'ascending'); s.th.dataset.sortOrder = String(i + 1);
    if (list.length > 1) s.th.querySelector('button')?.insertAdjacentHTML('beforeend', `<span class="sort-order" aria-label="ordem ${i + 1}">${i + 1}</span>`);
  });
  if (table.dataset.sort === 'local') sortRows(table, list);
  table.dispatchEvent(new CustomEvent('grin:sort', { bubbles: true, detail: list.map(({ key, dir }) => ({ key, dir })) }));
}

function sortRows(table, list) {
  const heads = [...table.querySelectorAll('thead th')], body = table.tBodies[0]; if (!body) return;
  const col = list.map((s) => ({ i: heads.indexOf(s.th), dir: s.dir === 'desc' ? -1 : 1, num: s.th.classList.contains('numeric') }));
  const val = (tr, c) => { const t = tr.cells[c.i]?.textContent.trim() ?? ''; return c.num ? Number(t.replace(/\./g, '').replace(',', '.')) || 0 : t; };
  const rows = [...body.rows].filter((r) => !r.classList.contains('skeleton')).sort((a, b) => { for (const c of col) { const x = val(a, c), y = val(b, c); const r = c.num ? x - y : String(x).localeCompare(String(y), 'pt-BR', { sensitivity: 'base', numeric: true }); if (r) return r * c.dir; } return 0; });
  body.append(...rows, ...body.querySelectorAll('tr.skeleton'));
}

function setupSort(table) {
  table.querySelectorAll('thead th > button').forEach((btn) => btn.addEventListener('click', (e) => {
    const th = btn.closest('th'); let list = readSort(table); const cur = list.find((s) => s.th === th);
    if (e.shiftKey) {
      if (!cur) list.push({ th, key: keyOf(th), dir: 'asc' });
      else if (cur.dir === 'asc') cur.dir = 'desc';
      else list = list.filter((s) => s !== cur);
    } else list = [{ th, key: keyOf(th), dir: cur && list.length === 1 && cur.dir === 'asc' ? 'desc' : 'asc' }];
    writeSort(table, list);
  }));
}

function setupResize(table) {
  table.querySelectorAll('thead .col-resize').forEach((h) => {
    const th = h.closest('th'); const start = th.style.width;
    h.setAttribute('role', 'separator'); h.setAttribute('aria-orientation', 'vertical'); h.tabIndex = 0;
    if (!h.hasAttribute('aria-label')) h.setAttribute('aria-label', `Largura da coluna ${keyOf(th)}`);
    const set = (w) => { th.style.width = `${Math.max(64, Math.round(w))}px`; table.dispatchEvent(new CustomEvent('grin:resize', { bubbles: true, detail: { key: keyOf(th), width: th.offsetWidth } })); };
    h.addEventListener('pointerdown', (e) => {
      e.preventDefault(); h.setPointerCapture(e.pointerId); const x0 = e.clientX, w0 = th.offsetWidth;
      const move = (ev) => set(w0 + ev.clientX - x0);
      const up = () => { h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); };
      h.addEventListener('pointermove', move); h.addEventListener('pointerup', up);
    });
    h.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); set(th.offsetWidth + (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 64 : 16)); } });
    h.addEventListener('dblclick', () => { th.style.width = start; table.dispatchEvent(new CustomEvent('grin:resize', { bubbles: true, detail: { key: keyOf(th), width: th.offsetWidth } })); });
  });
}

// setupTables() also prepares tables added later by the page
function setupTables(root = document) { root.querySelectorAll('table.table[data-sortable], table.table[data-resizable]').forEach((t) => { if (t.dataset.grinTable) return; t.dataset.grinTable = '1'; if (t.hasAttribute('data-sortable')) setupSort(t); if (t.hasAttribute('data-resizable')) setupResize(t); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupTables(), { once: true }); else setupTables();
Object.assign(Grin, { setupTables });
}

// ---------- components/table/cells.js ----------
{
// Grin table: cells marked as in a spreadsheet, only in tables with data-cells. Markup: table.table[data-cells="name"]
// > thead th[data-key] (the columns that take part; the selection column and the action column have no data-key).
// Mouse: a click marks a cell; dragging or Shift+click marks a rectangle; a click on the header (outside its buttons)
// marks the whole column. Keys while a cell is marked and the focus is not in a field: arrows move, Shift+arrows grow
// the rectangle, Shift+Space marks the rows, Ctrl+Space the columns, Ctrl+A everything, Esc clears.
// Ctrl+C (⌘C) copies the rectangle as tab-separated text, with the header row when whole columns are marked.
// Each cell copies td[data-value] when present (the raw number), otherwise the value of its field or its text.
// Paginated tables: tr[data-row] is the position of the row in all the data and table[data-rows] the number of rows,
// so a column covers every row; the page fills e.detail.text in grin:cellcopy for the rows that are not on the page.
// Events: grin:cellselect (detail = { r0, r1, c0, c1, keys, column, cells }) after each change, null when cleared;
// grin:cellcopy (detail = { ...range, text }) before writing the clipboard, with text that the page may replace;
// grin:cellrow (detail = { row }) when the keyboard reaches a row that is not on the page;
// grin:cellopen (detail = { row, key }) on a double click or Enter on a cell, for the page to open the record.
// Right click (or Ctrl+click on a Mac, or the menu key) on a cell: a menu with the actions of the row and the copy of the
// marked cells. Inside the marked rectangle the marking stays; outside it, that cell is marked first. grin:cellmenu
// (detail = { row, key, items }) comes before the menu opens: the page adds { label, icon, onSelect } to items, only
// things such as open and edit, never archiving or deleting. preventDefault() keeps the browser's own menu.
// The keys and the copy work with the focus on the page or in the table; a field or another control keeps its own keys.
// The status goes to [data-cells-status] inside the same .table-wrap (or the element named by data-cells-status on the
// table): number of cells and size, or count, sum and average for one numeric column. preventDefault() on
// grin:cellselect leaves the status to the page. The selection survives a redraw with the same data-cells name.
const { toast } = Grin;
const { icon } = Grin;
const state = new Map(); // data-cells name -> { a: [row, col], b: [row, col], column, copied }
let active = null, drag = null;

const nameOf = (t) => t.dataset.cells || t.id || 'table';
const heads = (t) => [...t.querySelectorAll('thead th[data-key]')];
const colOf = (t, cell) => { const th = t.tHead && t.tHead.rows[0] && t.tHead.rows[0].cells[cell.cellIndex]; return th && th.hasAttribute('data-key') ? heads(t).indexOf(th) : -1; };
const bodyRows = (t) => (t.tBodies[0] ? [...t.tBodies[0].rows].filter((r) => !r.classList.contains('skeleton')) : []);
const rowOf = (t, tr) => (tr.dataset.row != null ? Number(tr.dataset.row) : bodyRows(t).indexOf(tr));
const lastRow = (t) => (t.dataset.rows != null ? Number(t.dataset.rows) : bodyRows(t).length) - 1;
const range = (s) => s && { r0: Math.min(s.a[0], s.b[0]), r1: Math.max(s.a[0], s.b[0]), c0: Math.min(s.a[1], s.b[1]), c1: Math.max(s.a[1], s.b[1]) };
// the focus is on the page (the body or a container of the table, such as main[tabindex]) or in the table, outside its fields, and the table is not behind a modal layer (a table inside the open dialog or drawer keeps its keys)
const hasKeys = (t) => { const f = document.activeElement; return !t.closest('[inert]') && [...document.querySelectorAll('dialog[open]')].every((d) => d.contains(t)) && !isField(f) && (!f || f.contains(t) || t.contains(f)); };
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform);
const fmt = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const plural = (n, one, many) => `${fmt(n)} ${n === 1 ? one : many}`;

function cellValue(td) {
  if (!td) return '';
  if (td.dataset.value != null) return td.dataset.value;
  const f = td.querySelector('input:not([type=checkbox]):not([type=radio]), select, textarea');
  if (f) return f.tagName === 'SELECT' ? (f.selectedOptions[0] ? f.selectedOptions[0].textContent.trim() : '') : f.value;
  return td.textContent.replace(/\s+/g, ' ').trim();
}

// the visible cells of a column, by row position
function cellsByRow(t) {
  const map = new Map(), hs = heads(t), col = hs.map((h) => h.cellIndex); // the columns are read once: a long table has thousands of cells
  bodyRows(t).forEach((tr, i) => { const cells = tr.cells; map.set(tr.dataset.row != null ? Number(tr.dataset.row) : i, col.map((c) => cells[c])); });
  return { map, hs };
}

function statusEl(t) {
  const sel = t.dataset.cellsStatus;
  if (sel) return document.querySelector(sel);
  const wrap = t.closest('.table-wrap') || t.parentElement;
  return wrap && wrap.querySelector('[data-cells-status]');
}

function statusText(t, R) {
  const nr = R.r1 - R.r0 + 1, nc = R.c1 - R.c0 + 1, key = isMac() ? '⌘C' : 'Ctrl+C';
  if (nc === 1 && nr > 1) {
    const { map, hs } = cellsByRow(t), th = hs[R.c0];
    if (th.classList.contains('numeric')) {
      const vs = []; for (const [r, cols] of map) if (r >= R.r0 && r <= R.r1) { const td = cols[R.c0], raw = cellValue(td), v = td && td.dataset.value != null ? Number(raw) : Number(String(raw).replace(/\./g, '').replace(',', '.')); if (raw !== '' && Number.isFinite(v)) vs.push(v); }
      if (vs.length) { const s = vs.reduce((a, v) => a + v, 0); return `<b>${th.textContent.trim()}</b> · ${plural(vs.length, 'valor', 'valores')} · Soma <b>${fmt(s)}</b> · Média <b>${fmt(s / vs.length)}</b>`; }
    }
  }
  return `<b>${plural(nr * nc, 'célula', 'células')}</b>${nr * nc > 1 ? ` · ${plural(nr, 'linha', 'linhas')} × ${plural(nc, 'coluna', 'colunas')}` : ''} · ${key} copia`;
}

function paint(t) {
  for (const el of t.querySelectorAll('.cell-selected')) el.classList.remove('cell-selected', 'cell-top', 'cell-bottom', 'cell-left', 'cell-right', 'cell-copied');
  const s = state.get(nameOf(t)), R = range(s), st = statusEl(t);
  if (!R) { if (st) st.innerHTML = ''; return; }
  const { map, hs } = cellsByRow(t), mark = (el, r, c, top) => {
    el.classList.add('cell-selected');
    if (top) el.classList.add('cell-top'); if (r === R.r1) el.classList.add('cell-bottom'); if (c === R.c0) el.classList.add('cell-left'); if (c === R.c1) el.classList.add('cell-right');
    if (s.copied) el.classList.add('cell-copied');
  };
  for (const [r, cols] of map) if (r >= R.r0 && r <= R.r1) for (let c = R.c0; c <= R.c1; c++) if (cols[c]) mark(cols[c], r, c, r === R.r0 && !s.column);
  if (s.column) for (let c = R.c0; c <= R.c1; c++) { const th = hs[c]; if (th) { th.classList.add('cell-selected', 'cell-top'); if (c === R.c0) th.classList.add('cell-left'); if (c === R.c1) th.classList.add('cell-right'); if (s.copied) th.classList.add('cell-copied'); } }
  if (!s.copied) return;
  // the dashes of each cell continue those of the cell before it; all the reads come before the writes
  const els = [...t.querySelectorAll('.cell-copied')], at = els.map((el) => el.getBoundingClientRect()); if (!els.length) return;
  const x0 = Math.min(...at.map((r) => r.left)), y0 = Math.min(...at.map((r) => r.top)), shift = (v) => `${-Math.round((v % 10) * 10) / 10}px`;
  els.forEach((el, i) => { el.style.setProperty('--cell-x', shift(at[i].left - x0)); el.style.setProperty('--cell-y', shift(at[i].top - y0)); });
}

// scrolls the active cell into view, below the sticky header and beside the sticky columns
function reveal(t) {
  const s = state.get(nameOf(t)), { map } = cellsByRow(t), td = s && map.get(s.b[0]) && map.get(s.b[0])[s.b[1]]; if (!td) return;
  let box = t.parentElement; while (box && box !== document.body && !/auto|scroll/.test(getComputedStyle(box).overflowY + getComputedStyle(box).overflowX)) box = box.parentElement;
  if (!box || box === document.body) { td.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return; }
  const c = td.getBoundingClientRect(), b = box.getBoundingClientRect(), top = b.top + box.clientTop + t.tHead.offsetHeight, bottom = b.top + box.clientTop + box.clientHeight;
  if (c.top < top) box.scrollTop -= top - c.top; else if (c.bottom > bottom) box.scrollTop += c.bottom - bottom;
  if (getComputedStyle(td).position === 'sticky') return;
  let left = b.left + box.clientLeft, right = left + box.clientWidth;
  for (const x of td.parentElement.cells) if (getComputedStyle(x).position === 'sticky' && getComputedStyle(x).left !== 'auto') left = Math.max(left, x.getBoundingClientRect().right);
    else if (x.classList.contains('sticky-end') && getComputedStyle(x).position === 'sticky') right = Math.min(right, x.getBoundingClientRect().left);
  if (c.left < left) box.scrollLeft -= left - c.left; else if (c.right > right) box.scrollLeft += c.right - right;
}

function announce(t) {
  const s = state.get(nameOf(t)), R = range(s);
  const detail = R ? { ...R, keys: heads(t).slice(R.c0, R.c1 + 1).map((h) => h.dataset.key), column: !!s.column, cells: (R.r1 - R.r0 + 1) * (R.c1 - R.c0 + 1) } : null;
  const ok = t.dispatchEvent(new CustomEvent('grin:cellselect', { bubbles: true, cancelable: true, detail }));
  const st = statusEl(t); if (ok && st && R) st.innerHTML = statusText(t, R);
}

function selectCells(t, a, b, { column = false, scroll = false } = {}) {
  if (active && active !== t && document.contains(active)) clearCells(active); // one marked table at a time
  state.set(nameOf(t), { a, b, column, scroll }); active = t;
  // the arrows reached a cell outside the page: the page changes the page and redraws. Marking a column or everything keeps the page
  if (scroll && !bodyRows(t).some((tr) => rowOf(t, tr) === b[0])) t.dispatchEvent(new CustomEvent('grin:cellrow', { bubbles: true, detail: { row: b[0] } }));
  const now = document.querySelector(`table.table[data-cells="${CSS.escape(nameOf(t))}"]`) || t;
  paint(now); announce(now); if (scroll) { if (bodyRows(now).some((tr) => rowOf(now, tr) === b[0])) state.get(nameOf(now)).scroll = false; reveal(now); }
}

// for a page that copies the marked cells by itself, such as from a menu: shows the same line as Ctrl+C
function markCopied(t) { const s = state.get(nameOf(t)); if (s) { s.copied = true; paint(t); } }

function clearCells(t) { if (!state.has(nameOf(t))) return; state.delete(nameOf(t)); paint(t); announce(t); if (active === t) active = null; }

function copyText(t) {
  const s = state.get(nameOf(t)), R = range(s); if (!R) return '';
  const { map, hs } = cellsByRow(t), clean = (v) => String(v ?? '').replace(/[\t\r\n]+/g, ' '), lines = [];
  // a number in td[data-value] has a decimal point; the copy has a comma, which is what a spreadsheet in Portuguese reads
  const value = (td, c) => { const v = cellValue(td); return td && td.dataset.value != null && hs[c].classList.contains('numeric') && /^-?\d+\.\d+$/.test(v) ? v.replace('.', ',') : v; };
  if (s.column) lines.push(hs.slice(R.c0, R.c1 + 1).map((h) => clean(h.textContent.trim())).join('\t'));
  for (const [r, cols] of [...map].sort((x, y) => x[0] - y[0])) if (r >= R.r0 && r <= R.r1) { const row = []; for (let c = R.c0; c <= R.c1; c++) row.push(clean(value(cols[c], c))); lines.push(row.join('\t')); }
  return lines.join('\r\n');
}

const tableOf = (el) => el && el.closest && el.closest('table.table[data-cells]');
const isField = (el) => el && el.matches && el.matches('input, select, textarea, [contenteditable="true"]');

document.addEventListener('pointerdown', (e) => {
  const t = tableOf(e.target);
  if (!t) { if (active && !e.target.closest('[data-cells-status], .toasts, .cells-menu')) clearCells(active); return; }
  if (e.button !== 0 || (e.ctrlKey && isMac()) || e.target.closest('input, select, textarea, label, .col-resize, thead button, thead a')) return;
  const th = e.target.closest('thead th[data-key]'), td = e.target.closest('tbody td'), s = state.get(nameOf(t));
  if (th) { const c = heads(t).indexOf(th); selectCells(t, e.shiftKey && s && s.column ? [0, s.a[1]] : [0, c], [lastRow(t), c], { column: true }); drag = { t, column: true }; return; }
  if (!td) return;
  const c = colOf(t, td), r = rowOf(t, td.parentElement); if (c < 0) return;
  selectCells(t, e.shiftKey && s && !s.column ? s.a : [r, c], [r, c]); drag = { t, moved: false };
});
document.addEventListener('pointermove', (e) => {
  if (!drag || !(e.buttons & 1)) return;
  const el = document.elementFromPoint(e.clientX, e.clientY), s = state.get(nameOf(drag.t)); if (!el || !s || tableOf(el) !== drag.t) return;
  if (drag.column) { const th = el.closest('thead th[data-key]'); const c = th && heads(drag.t).indexOf(th); if (th && c !== s.b[1]) { s.b = [s.b[0], c]; paint(drag.t); announce(drag.t); } return; }
  const td = el.closest('tbody td'); if (!td) return;
  const c = colOf(drag.t, td), r = rowOf(drag.t, td.parentElement);
  if (c >= 0 && (r !== s.b[0] || c !== s.b[1])) { s.b = [r, c]; drag.moved = true; paint(drag.t); announce(drag.t); }
});
document.addEventListener('pointerup', () => {
  // after a drag, the click that ends it does not open the link or the row
  if (drag && drag.moved) { const stop = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => document.removeEventListener('click', stop, true), 0); }
  drag = null;
});
document.addEventListener('pointercancel', () => { drag = null; });
const openCell = (t, row, col) => t.dispatchEvent(new CustomEvent('grin:cellopen', { bubbles: true, detail: { row, key: heads(t)[col].dataset.key } }));
document.addEventListener('dblclick', (e) => {
  const t = tableOf(e.target), td = t && e.target.closest('tbody td'); if (!td || e.target.closest('a, button, input, select, textarea, label')) return;
  const c = colOf(t, td); if (c >= 0) openCell(t, rowOf(t, td.parentElement), c);
});
document.addEventListener('keydown', (e) => {
  const t = active && document.contains(active) ? active : active && document.querySelector(`table.table[data-cells="${CSS.escape(nameOf(active))}"]`);
  const s = t && state.get(nameOf(t)); if (!s || !hasKeys(t)) return;
  const nr = lastRow(t), nc = heads(t).length - 1, mod = e.ctrlKey || e.metaKey;
  const mv = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
  // after the arrows, a name button clicked before does not keep Enter for its own row
  if (mv && !mod && !e.altKey) { e.preventDefault(); if (document.activeElement !== document.body) document.activeElement.blur(); const n = [Math.max(0, Math.min(nr, s.b[0] + mv[0])), Math.max(0, Math.min(nc, s.b[1] + mv[1]))]; selectCells(t, e.shiftKey ? s.a : n, n, { column: e.shiftKey && s.column && !mv[0], scroll: true }); return; }
  if (e.key === 'Enter' && !mod && !e.altKey && !(document.activeElement.closest && document.activeElement.closest('a, button'))) { e.preventDefault(); openCell(t, s.b[0], s.b[1]); return; }
  if (e.key === 'Escape') { e.preventDefault(); clearCells(t); return; } // in a drawer, the next Esc closes it
  if (mod && e.key.toLowerCase() === 'a') { e.preventDefault(); selectCells(t, [0, 0], [nr, nc], { column: true }); return; }
  if (e.key === ' ' && e.shiftKey && !mod) { e.preventDefault(); selectCells(t, [s.a[0], 0], [s.b[0], nc]); return; }
  if (e.key === ' ' && mod) { e.preventDefault(); selectCells(t, [0, s.a[1]], [nr, s.b[1]], { column: true }); }
});
// the text to copy, after the page had the chance to replace it in grin:cellcopy
function textOf(t) {
  const s = state.get(nameOf(t)), R = range(s), detail = { ...R, keys: heads(t).slice(R.c0, R.c1 + 1).map((h) => h.dataset.key), column: !!s.column, text: copyText(t) };
  t.dispatchEvent(new CustomEvent('grin:cellcopy', { bubbles: true, detail }));
  return detail.text;
}
const count = (t) => { const R = range(state.get(nameOf(t))); return (R.r1 - R.r0 + 1) * (R.c1 - R.c0 + 1); };
const copied = (t) => { markCopied(t); toast(plural(count(t), 'célula copiada', 'células copiadas')); };
document.addEventListener('copy', (e) => {
  const t = active && document.contains(active) ? active : null, s = t && state.get(nameOf(t));
  if (!s || !hasKeys(t)) return;
  const sel = getSelection(); if (sel && String(sel).trim()) return; // text marked with the mouse copies as text
  const text = textOf(t); if (!text) return;
  e.preventDefault(); e.clipboardData.setData('text/plain', text); copied(t);
});

// ---------- right-click menu ----------
async function writeClipboard(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* no permission, or a page without https */ }
  const ta = Object.assign(document.createElement('textarea'), { value: text }); ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch { /* stays false */ } ta.remove(); return ok;
}
async function copyFromMenu(t) {
  const text = textOf(t); if (!text) return;
  if (await writeClipboard(text)) copied(document.contains(t) ? t : active || t); else toast('Não foi possível copiar.', { type: 'crit' });
}
let menu = null; // { el, tr, focus }
function closeCellsMenu(returnFocus) {
  if (!menu) return;
  const { el, tr, focus } = menu; menu = null; el.remove(); tr.classList.remove('row-menu');
  if (returnFocus && focus && focus !== document.body && document.contains(focus)) focus.focus({ preventScroll: true });
}
function openCellsMenu(t, tr, items, x, y) {
  closeCellsMenu();
  const el = Object.assign(document.createElement('div'), { className: 'menu cells-menu', tabIndex: -1 });
  el.setAttribute('role', 'menu'); el.setAttribute('aria-label', 'Ações da linha');
  for (const it of items) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'menu-item' }), label = Object.assign(document.createElement('span'), { className: 'menu-label', textContent: it.label });
    b.setAttribute('role', 'menuitem'); b.innerHTML = it.icon ? icon(it.icon) : ''; b.append(label);
    if (it.kbd) b.append(Object.assign(document.createElement('kbd'), { textContent: it.kbd }));
    b.addEventListener('click', () => { closeCellsMenu(true); it.onSelect(); }); el.append(b);
  }
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  (t.closest('dialog[open]') || document.body).append(el); // above an open drawer
  const r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  el.style.left = `${Math.max(8, Math.min(x, vw - r.width - 8))}px`;
  el.style.top = `${y + r.height + 8 <= vh ? y : Math.max(8, y - r.height)}px`;
  tr.classList.add('row-menu'); menu = { el, tr, focus: document.activeElement }; el.focus({ preventScroll: true });
}
document.addEventListener('contextmenu', (e) => {
  let t = tableOf(e.target), td = t && e.target.closest('tbody td'), x = e.clientX, y = e.clientY;
  if (!t && active && e.button !== 2 && !e.ctrlKey && document.contains(active) && state.has(nameOf(active)) && hasKeys(active)) { // the menu key, with a cell marked
    const s = state.get(nameOf(active)), cols = cellsByRow(active).map.get(s.b[0]); td = cols && cols[s.b[1]]; if (!td) return;
    t = active; const r = td.getBoundingClientRect(); x = r.left + 12; y = r.bottom;
  }
  closeCellsMenu();
  if (!td || isField(e.target) || e.target.closest('label')) return; // a field keeps the browser's menu, with paste and spelling
  const c = colOf(t, td), tr = td.parentElement, row = rowOf(t, tr), items = []; if (c < 0) return;
  if (!t.dispatchEvent(new CustomEvent('grin:cellmenu', { bubbles: true, cancelable: true, detail: { row, key: heads(t)[c].dataset.key, items } }))) return;
  e.preventDefault();
  if (!td.classList.contains('cell-selected')) selectCells(t, [row, c], [row, c]); else active = t;
  const n = count(t), now = document.contains(t) ? t : active, line = document.contains(tr) ? tr : bodyRows(now).find((l) => rowOf(now, l) === row);
  openCellsMenu(now, line, [...items, { label: n === 1 ? 'Copiar célula' : `Copiar ${fmt(n)} células`, icon: 'copy', kbd: isMac() ? '⌘C' : 'Ctrl+C', onSelect: () => copyFromMenu(now) }], x, y);
});
// while the menu is open, a click outside only closes it and the marking stays, as in the menus of the system
document.addEventListener('pointerdown', (e) => {
  if (!menu || menu.el.contains(e.target)) return;
  closeCellsMenu(); if (e.button !== 0 || (e.ctrlKey && isMac())) return;
  e.stopImmediatePropagation();
  const stop = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', stop, { capture: true, once: true });
  document.addEventListener('pointerup', () => setTimeout(() => document.removeEventListener('click', stop, true), 0), { capture: true, once: true });
}, true);
document.addEventListener('keydown', (e) => {
  if (!menu) return;
  const els = [...menu.el.querySelectorAll('.menu-item')], i = els.indexOf(document.activeElement), n = els.length;
  const to = { ArrowDown: (i + 1) % n, ArrowUp: i < 1 ? n - 1 : i - 1, Home: 0, End: n - 1 }[e.key];
  if (to != null) els[to].focus(); else if (e.key === 'Escape' || e.key === 'Tab') closeCellsMenu(true); else return;
  e.preventDefault(); e.stopImmediatePropagation();
}, true);
addEventListener('scroll', (e) => { if (menu && !menu.el.contains(e.target)) closeCellsMenu(); }, true);
for (const ev of ['resize', 'blur', 'hashchange']) addEventListener(ev, () => closeCellsMenu());

// setupCells() repaints the selection after the page redraws a table with the same data-cells name
function setupCells(root = document) { root.querySelectorAll('table.table[data-cells]').forEach((t) => { if (state.has(nameOf(t))) { if (active && !document.contains(active) && nameOf(active) === nameOf(t)) active = t; paint(t); announce(t); const s = state.get(nameOf(t)); if (s.scroll) { s.scroll = false; reveal(t); } } }); }
Object.assign(Grin, { selectCells, markCopied, clearCells, setupCells });
}

// ---------- components/datefield/datefield.js ----------
{
// Grin date field. Markup: .date-field > input.input[inputmode=numeric] + button (calendar). Typing keeps only digits
// and writes dd/mm/aaaa; a complete date that does not exist sets aria-invalid. The button opens a calendar below the field.
// Calendar keys: arrows move one day or one week, PageUp/PageDown one month, Home/End the start or end of the week,
// Enter or Space choose, Esc closes and returns focus to the button. Choosing writes the date and fires input and change.
// data-min and data-max (aaaa-mm-dd) on .date-field limit the dates.
const { icon } = Grin;
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmt = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
function parseDate(text) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text || ''); if (!m) return null;
  const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return d.getDate() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 ? d : null;
}
const maskDate = (v) => { const x = v.replace(/\D/g, '').slice(0, 8); return x.length > 4 ? `${x.slice(0, 2)}/${x.slice(2, 4)}/${x.slice(4)}` : x.length > 2 ? `${x.slice(0, 2)}/${x.slice(2)}` : x; };

function setup(box) {
  const input = box.querySelector('input'), btn = box.querySelector('button');
  const min = box.dataset.min || '', max = box.dataset.max || '';
  const allowed = (d) => (!min || iso(d) >= min) && (!max || iso(d) <= max);
  let cal = null, focus = null;
  const check = () => { const done = input.value.length === 10, d = parseDate(input.value); input.setAttribute('aria-invalid', String(done && (!d || !allowed(d)))); };
  input.addEventListener('input', () => { const pos = input.selectionStart === input.value.length; input.value = maskDate(input.value); if (pos) input.setSelectionRange(input.value.length, input.value.length); check(); });
  input.addEventListener('blur', check);
  const close = (back) => { if (!cal) return; cal.remove(); cal = null; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); };
  const choose = (d) => { input.value = fmt(d); check(); input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); close(true); };
  const render = () => {
    const y = focus.getFullYear(), m = focus.getMonth(), first = new Date(y, m, 1), today = iso(new Date()), sel = parseDate(input.value);
    const startDay = new Date(y, m, 1 - first.getDay());
    let rows = '';
    for (let w = 0; w < 6; w++) {
      rows += '<tr>';
      for (let i = 0; i < 7; i++) {
        const d = new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + w * 7 + i), out = d.getMonth() !== m, k = iso(d);
        rows += `<td><button type="button" class="calendar-day${out ? ' outside' : ''}" data-date="${k}" tabindex="${k === iso(focus) ? 0 : -1}"${k === today ? ' aria-current="date"' : ''}${sel && k === iso(sel) ? ' aria-selected="true"' : ''}${allowed(d) ? '' : ' disabled'} aria-label="${d.getDate()} de ${MONTHS[d.getMonth()]} de ${d.getFullYear()}, ${DAY_NAMES[d.getDay()]}">${d.getDate()}</button></td>`;
      }
      rows += '</tr>';
    }
    cal.innerHTML = `<div class="calendar-head"><button type="button" class="btn ghost icon sm" data-step="-1" aria-label="Mês anterior">${icon('chevron-left')}</button><b aria-live="polite">${MONTHS[m]} de ${y}</b><button type="button" class="btn ghost icon sm" data-step="1" aria-label="Próximo mês">${icon('chevron-right')}</button></div>
      <table class="calendar-grid" role="grid"><thead><tr>${DAYS.map((d, i) => `<th scope="col" abbr="${DAY_NAMES[i]}">${d}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
  };
  const moveTo = (d, keepFocus) => { focus = d; render(); if (keepFocus !== false) cal.querySelector(`[data-date="${iso(d)}"]`)?.focus(); };
  const open = () => {
    if (cal) { close(true); return; }
    focus = parseDate(input.value) || new Date();
    cal = document.createElement('div'); cal.className = 'calendar'; cal.setAttribute('role', 'dialog'); cal.setAttribute('aria-label', 'Calendário');
    box.append(cal); btn.setAttribute('aria-expanded', 'true'); moveTo(focus);
    cal.addEventListener('click', (e) => {
      const step = e.target.closest('[data-step]'); if (step) { const n = Number(step.dataset.step); moveTo(new Date(focus.getFullYear(), focus.getMonth() + n, Math.min(focus.getDate(), 28)), false); return; }
      const day = e.target.closest('.calendar-day'); if (day && !day.disabled) choose(new Date(`${day.dataset.date}T00:00`));
    });
    cal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); return; }
      if (!e.target.classList.contains('calendar-day')) return;
      const f = focus, k = e.key; let d = null;
      if (k === 'ArrowLeft') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() - 1);
      else if (k === 'ArrowRight') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 1);
      else if (k === 'ArrowUp') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() - 7);
      else if (k === 'ArrowDown') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 7);
      else if (k === 'PageUp') d = new Date(f.getFullYear(), f.getMonth() - 1, Math.min(f.getDate(), 28));
      else if (k === 'PageDown') d = new Date(f.getFullYear(), f.getMonth() + 1, Math.min(f.getDate(), 28));
      else if (k === 'Home') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() - f.getDay());
      else if (k === 'End') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 6 - f.getDay());
      if (d) { e.preventDefault(); moveTo(d); }
    });
  };
  btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', open);
  document.addEventListener('pointerdown', (e) => { if (cal && !box.contains(e.target)) close(false); });
}
// setupDateFields() also prepares fields added later by the page
function setupDateFields(root = document) { root.querySelectorAll('.date-field').forEach((b) => { if (b.dataset.grinDate) return; b.dataset.grinDate = '1'; setup(b); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupDateFields(), { once: true }); else setupDateFields();
Object.assign(Grin, { parseDate, maskDate, setupDateFields });
}

// ---------- components/mask/mask.js ----------
{
// Grin masked fields: phone by country and company identification (CNPJ, NIT, RUT, CUIT, RFC, EIN).
// Phone: .phone-field > select.select (countries, value = country code such as BR) + input.input[type=tel]. The number is
// written in the national format; pasting "+55 11 99000-0123" or "0055…" sets the country. A number with the wrong
// length sets aria-invalid. The input keeps the full number in data-e164 (+5511990000123).
// Identification: input.input[data-mask="cnpj|nit|rut|cuit|rfc|ein"], or data-mask-from="#select-id" to follow a select
// with the type. Typing keeps letters and digits and writes the mask; a value with a wrong check digit sets aria-invalid.
// Both fire grin:validate with detail { value, valid, error } on blur. The functions below also serve pages that draw
// their own fields: formatIdent, validateIdent, parsePhone, formatPhone, validatePhone.
const PHONE_COUNTRIES = {
  BR: { name: 'Brasil', code: '55', len: [10, 11] }, AR: { name: 'Argentina', code: '54', len: [10, 11] },
  CL: { name: 'Chile', code: '56', len: [9, 9] }, CO: { name: 'Colômbia', code: '57', len: [10, 10] },
  US: { name: 'Estados Unidos', code: '1', len: [10, 10] }, MX: { name: 'México', code: '52', len: [10, 10] },
  PE: { name: 'Peru', code: '51', len: [8, 9] },
};
const byCodeLength = Object.entries(PHONE_COUNTRIES).sort((a, b) => b[1].code.length - a[1].code.length);

function parsePhone(raw, country = 'BR') {
  const s = (raw || '').trim(); let d = s.replace(/\D/g, '');
  if (s.startsWith('+') || s.startsWith('00')) {
    if (s.startsWith('00')) d = d.slice(2);
    const hit = byCodeLength.find(([, c]) => d.startsWith(c.code));
    if (hit) return { country: hit[0], number: d.slice(hit[1].code.length) };
  }
  return { country, number: d };
}
function formatPhone(country, n) {
  if (!n) return '';
  const L = n.length;
  if (country === 'BR' && L >= 10) { const r = n.slice(2); return `${n.slice(0, 2)} ${r.length === 9 ? `${r.slice(0, 5)}-${r.slice(5)}` : `${r.slice(0, 4)}-${r.slice(4)}`}`; }
  if (country === 'US' && L === 10) return `${n.slice(0, 3)}-${n.slice(3, 6)}-${n.slice(6)}`;
  if (country === 'CO' && L === 10) return `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
  if (country === 'CL' && L === 9) return `${n.slice(0, 1)} ${n.slice(1, 5)} ${n.slice(5)}`;
  if (country === 'MX' && L === 10) return `${n.slice(0, 2)} ${n.slice(2, 6)} ${n.slice(6)}`;
  if (country === 'AR' && L >= 10) return `${n.slice(0, 2)} ${n.slice(2, L - 4)}-${n.slice(-4)}`;
  if (country === 'PE' && L === 9) return `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`;
  return n;
}
function validatePhone(country, n) {
  if (!n) return { value: '', valid: true };
  const c = PHONE_COUNTRIES[country], [a, b] = c ? c.len : [6, 15];
  if (n.length < a || n.length > b) return { value: n, valid: false, error: `Telefone com ${n.length} dígitos; o esperado é ${a === b ? a : `${a} a ${b}`}, sem o código do país.` };
  return { value: `+${c ? c.code : ''}${n}`, valid: true };
}

const cleanIdent = (s) => (s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
const cnpjDV = (s) => {
  const v = [...s.slice(0, 12)].map((c) => c.charCodeAt(0) - 48);
  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const a = v.reduce((t, x, i) => t + x * w1[i], 0) % 11, d1 = a < 2 ? 0 : 11 - a;
  const b = [...v, d1].reduce((t, x, i) => t + x * w2[i], 0) % 11, d2 = b < 2 ? 0 : 11 - b;
  return `${d1}${d2}`;
};
const nitDV = (n) => { const w = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71]; const s = [...n].reverse().reduce((t, x, i) => t + Number(x) * w[i], 0) % 11; return String(s > 1 ? 11 - s : s); };
const rutDV = (n) => { let s = 0, m = 2; for (const c of [...n].reverse()) { s += Number(c) * m; m = m === 7 ? 2 : m + 1; } const r = 11 - (s % 11); return r === 11 ? '0' : r === 10 ? 'K' : String(r); };
const cuitDV = (n) => { const w = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2]; const r = 11 - ([...n].reduce((t, x, i) => t + Number(x) * w[i], 0) % 11); return r === 11 ? '0' : r === 10 ? '9' : String(r); };
const dots = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Mask while typing: the value as far as it goes
function formatIdent(type, raw) {
  const v = cleanIdent(raw), t = (type || '').toUpperCase();
  if (t === 'CNPJ') { const x = v.slice(0, 14); return [x.slice(0, 2), x.slice(2, 5), x.slice(5, 8)].filter(Boolean).join('.') + (x.length > 8 ? `/${x.slice(8, 12)}` : '') + (x.length > 12 ? `-${x.slice(12)}` : ''); }
  if ((t === 'NIT' || t === 'RUT') && v.length > 1) return `${dots(v.slice(0, -1))}-${v.slice(-1)}`;
  if (t === 'CUIT') { const x = v.replace(/\D/g, '').slice(0, 11); return x.length > 10 ? `${x.slice(0, 2)}-${x.slice(2, 10)}-${x.slice(10)}` : x.length > 2 ? `${x.slice(0, 2)}-${x.slice(2)}` : x; }
  if (t === 'EIN') { const x = v.replace(/\D/g, '').slice(0, 9); return x.length > 2 ? `${x.slice(0, 2)}-${x.slice(2)}` : x; }
  return v;
}
function validateIdent(type, raw) {
  const c = cleanIdent(raw), t = (type || '').toUpperCase();
  if (!c) return { value: '', valid: true };
  const bad = (error) => ({ value: c, valid: false, error });
  if (t === 'CNPJ') {
    if (c.length !== 14 || !/^[0-9A-Z]{12}\d{2}$/.test(c)) return bad('CNPJ com 14 caracteres, como 48.291.735/0001-48.');
    if (/^(\d)\1{13}$/.test(c) || c.slice(12) !== cnpjDV(c)) return bad('Dígito verificador do CNPJ não confere.');
  } else if (t === 'NIT') { if (!/^\d{9,10}\d$/.test(c) || nitDV(c.slice(0, -1)) !== c.slice(-1)) return bad('Dígito verificador do NIT não confere.'); }
  else if (t === 'RUT') { if (!/^\d{7,8}[0-9K]$/.test(c) || rutDV(c.slice(0, -1)) !== c.slice(-1)) return bad('Dígito verificador do RUT não confere.'); }
  else if (t === 'CUIT') { if (!/^\d{11}$/.test(c) || cuitDV(c.slice(0, 10)) !== c.slice(-1)) return bad('Dígito verificador do CUIT não confere.'); }
  else if (t === 'RFC') { if (!/^[A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3}$/.test(c)) return bad('RFC com 12 ou 13 caracteres, como ABC010203XY1.'); }
  else if (t === 'EIN') { if (!/^\d{9}$/.test(c)) return bad('EIN com 9 dígitos, como 12-3456789.'); }
  return { value: c, valid: true };
}

const report = (input, r) => { input.setAttribute('aria-invalid', String(!r.valid)); input.dispatchEvent(new CustomEvent('grin:validate', { bubbles: true, detail: r })); };

function setupPhone(box) {
  const sel = box.querySelector('select'), input = box.querySelector('input');
  const apply = (raw) => { const p = parsePhone(raw, sel.value); sel.value = p.country; input.value = formatPhone(p.country, p.number); return p; };
  const done = () => { const p = apply(input.value); const r = validatePhone(p.country, p.number); if (r.valid && r.value) input.dataset.e164 = r.value; else delete input.dataset.e164; report(input, r); };
  input.addEventListener('paste', (e) => { const t = e.clipboardData?.getData('text'); if (!t) return; e.preventDefault(); apply(t); input.dispatchEvent(new Event('input', { bubbles: true })); });
  input.addEventListener('blur', done); sel.addEventListener('change', () => { if (input.value) done(); });
  if (input.value) apply(input.value);
}
function setupIdent(input) {
  const from = input.dataset.maskFrom ? document.querySelector(input.dataset.maskFrom) : null;
  const type = () => (from ? from.value : input.dataset.mask);
  input.addEventListener('input', () => { const end = input.selectionStart === input.value.length; input.value = formatIdent(type(), input.value); if (end) input.setSelectionRange(input.value.length, input.value.length); });
  input.addEventListener('blur', () => report(input, validateIdent(type(), input.value)));
  from?.addEventListener('change', () => { input.value = formatIdent(type(), input.value); if (input.value) report(input, validateIdent(type(), input.value)); });
  if (input.value) input.value = formatIdent(type(), input.value);
}
// setupMasks() also prepares fields added later by the page
function setupMasks(root = document) {
  root.querySelectorAll('.phone-field').forEach((b) => { if (b.dataset.grinMask) return; b.dataset.grinMask = '1'; setupPhone(b); });
  root.querySelectorAll('input[data-mask], input[data-mask-from]').forEach((i) => { if (i.dataset.grinMask) return; i.dataset.grinMask = '1'; setupIdent(i); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupMasks(), { once: true }); else setupMasks();
Object.assign(Grin, { PHONE_COUNTRIES, parsePhone, formatPhone, validatePhone, cleanIdent, formatIdent, validateIdent, setupMasks });
}

// ---------- components/filter/filter.js ----------
{
// Grin field filter: filters chosen field by field, with operators that depend on the field type.
// Markup: .field-filter[data-fields] > .chip-group > button.field-filter-add. data-fields is JSON:
// [{ "key": "cidade", "label": "Cidade", "type": "text|list|date|number", "options": ["…"] (list only) }].
// The button opens a panel in two steps: the field (with search), then the operator and the value. Each filter becomes a
// chip ("Cidade: é qualquer de “Recife”, “Natal”"); the chip label reopens the filter and the × removes it.
// Operators. Text: contém, é, é qualquer de (values separated by comma, semicolon or line break), não é, está vazio,
// não está vazio. List: é qualquer de, não é, está vazio, não está vazio. Date: antes de, depois de, entre, últimos N dias,
// meses ou anos, está vazio. Number: igual, maior que, menor que, entre, está vazio.
// Every change fires grin:filter with detail = the list of filters { key, op, value, value2, values, n, unit }.
// matchFilter(value, filter, type) and filterSummary(filter, field) serve pages that filter their own rows.
const { icon } = Grin;
const { parseDate, maskDate, setupDateFields } = Grin;
const FILTER_OPS = {
  text: [['contains', 'contém'], ['is', 'é'], ['anyOf', 'é qualquer de'], ['isNot', 'não é'], ['empty', 'está vazio'], ['notEmpty', 'não está vazio']],
  list: [['any', 'é qualquer de'], ['not', 'não é'], ['empty', 'está vazio'], ['notEmpty', 'não está vazio']],
  date: [['before', 'antes de'], ['after', 'depois de'], ['between', 'entre'], ['last', 'últimos'], ['empty', 'está vazio']],
  number: [['eq', 'igual'], ['gt', 'maior que'], ['lt', 'menor que'], ['between', 'entre'], ['empty', 'está vazio']],
};
const TYPE_NAMES = { text: 'Texto', list: 'Lista', date: 'Data', number: 'Número' };
const fold = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const splitValues = (v) => String(v || '').split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const shift = (iso, n, unit) => { const d = new Date(`${iso}T00:00`); if (unit === 'dias') d.setDate(d.getDate() + n); else if (unit === 'meses') d.setMonth(d.getMonth() + n); else d.setFullYear(d.getFullYear() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const brDate = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
const toNum = (v) => Number(String(v).replace(/\./g, '').replace(',', '.'));
const empty = (v) => v == null || v === '' || (Array.isArray(v) && !v.length);

function matchFilter(val, f, type) {
  const op = f.op;
  if (op === 'empty') return empty(val);
  if (op === 'notEmpty') return !empty(val);
  if (type === 'text') { const s = fold(val), q = fold(f.value); if (op === 'contains') return s.includes(q); if (op === 'is') return s === q; if (op === 'isNot') return s !== q; if (op === 'anyOf') return splitValues(f.value).some((x) => fold(x) === s); }
  if (type === 'list') { const arr = Array.isArray(val) ? val : empty(val) ? [] : [val], sel = f.values || []; if (op === 'any') return arr.some((x) => sel.includes(x)); if (op === 'not') return !arr.some((x) => sel.includes(x)); }
  if (type === 'date') { if (empty(val)) return false; const d = String(val).slice(0, 10); if (op === 'before') return d < f.value; if (op === 'after') return d > f.value; if (op === 'between') return d >= f.value && d <= f.value2; if (op === 'last') return d >= shift(isoToday(), -Number(f.n || 0), f.unit || 'dias') && d <= isoToday(); }
  if (type === 'number') { if (empty(val)) return false; const n = Number(val), a = toNum(f.value), b = toNum(f.value2); if (op === 'eq') return n === a; if (op === 'gt') return n > a; if (op === 'lt') return n < a; if (op === 'between') return n >= a && n <= b; }
  return true;
}
function filterSummary(f, field) {
  const t = field.type, op = f.op, label = (k) => (FILTER_OPS[t].find((o) => o[0] === k) || [, k])[1];
  if (op === 'empty' || op === 'notEmpty') return label(op);
  if (t === 'list') return (op === 'not' ? 'não é ' : '') + (f.values || []).join(', ');
  if (t === 'text') return op === 'anyOf' ? `é qualquer de ${splitValues(f.value).map((x) => `“${x}”`).join(', ')}` : `${label(op)} “${f.value || ''}”`;
  if (t === 'date') { if (op === 'last') return `últimos ${f.n} ${Number(f.n) === 1 ? { dias: 'dia', meses: 'mês', anos: 'ano' }[f.unit] : f.unit}`; if (op === 'between') return `entre ${brDate(f.value)} e ${brDate(f.value2)}`; return `${label(op)} ${brDate(f.value)}`; }
  if (t === 'number') return op === 'between' ? `entre ${f.value} e ${f.value2}` : `${label(op)} ${f.value}`;
  return '';
}

function setup(box) {
  const fields = JSON.parse(box.dataset.fields || '[]'), group = box.querySelector('.chip-group'), add = box.querySelector('.field-filter-add');
  let filters = [], panel = null, st = null;
  const fieldOf = (k) => fields.find((x) => x.key === k);
  const emit = () => box.dispatchEvent(new CustomEvent('grin:filter', { bubbles: true, detail: filters.map((f) => ({ ...f })) }));
  const chips = () => {
    group.querySelectorAll('.chip').forEach((c) => c.remove());
    filters.forEach((f, i) => {
      const d = fieldOf(f.key), text = `${d.label}: ${filterSummary(f, d)}`;
      add.insertAdjacentHTML('beforebegin', `<span class="chip"><button type="button" class="chip-label" data-edit="${i}" title="${esc(text)}">${esc(text)}</button><button type="button" class="chip-remove" data-remove="${i}" aria-label="Remover filtro ${esc(d.label)}">${icon('x', 14)}</button></span>`);
    });
  };
  const close = (back) => { if (!panel) return; panel.remove(); panel = null; add.setAttribute('aria-expanded', 'false'); if (back) (back.isConnected ? back : add).focus(); };
  const valid = () => {
    const d = fieldOf(st.key), t = d.type; if (['empty', 'notEmpty'].includes(st.op)) return true;
    if (t === 'list') return st.values.length > 0; if (t === 'text') return !!st.value.trim();
    if (t === 'date') return st.op === 'last' ? Number(st.n) > 0 : st.op === 'between' ? !!(st.value && st.value2) : !!st.value;
    return st.op === 'between' ? st.value !== '' && st.value2 !== '' : st.value !== '';
  };
  const apply = () => {
    if (!valid()) return; const d = fieldOf(st.key), f = { key: st.key, op: st.op };
    if (!['empty', 'notEmpty'].includes(st.op)) { if (d.type === 'list') f.values = st.values; else if (d.type === 'date' && st.op === 'last') { f.n = st.n; f.unit = st.unit; } else { f.value = st.value; if (st.op === 'between') f.value2 = st.value2; } }
    if (st.idx != null) filters[st.idx] = f; else filters.push(f);
    chips(); emit(); close(add);
  };
  const dateInput = (k, label) => `<div class="date-field"><input class="input" data-date="${k}" inputmode="numeric" maxlength="10" placeholder="dd/mm/aaaa" autocomplete="off" aria-label="${label}" value="${brDate(st[k])}"><button type="button" class="btn ghost icon sm" aria-label="Abrir calendário de ${label}">${icon('calendar')}</button></div>`;
  const render = () => {
    if (st.step === 'field') {
      const q = fold(st.q), used = new Set(filters.map((f) => f.key));
      const items = fields.filter((d) => !q || fold(d.label).includes(q));
      panel.innerHTML = `<input class="input sm" type="search" data-q placeholder="Buscar campo" aria-label="Buscar campo" value="${esc(st.q)}" autocomplete="off">
        <div class="field-filter-fields" role="list">${items.map((d) => `<button type="button" class="menu-item" data-field="${esc(d.key)}"><span>${esc(d.label)}</span><small class="field-filter-type">${used.has(d.key) ? 'em uso · ' : ''}${TYPE_NAMES[d.type]}</small></button>`).join('') || '<p class="field-hint">Nenhum campo encontrado.</p>'}</div>`;
      return;
    }
    const d = fieldOf(st.key), t = d.type, need = !['empty', 'notEmpty'].includes(st.op);
    let val = '';
    if (need && t === 'list') {
      const opts = (d.options || []).filter((o) => !st.q2 || fold(o).includes(fold(st.q2)));
      val = `${(d.options || []).length > 8 ? `<input class="input sm" type="search" data-q2 placeholder="Buscar valor" aria-label="Buscar valor" value="${esc(st.q2 || '')}" autocomplete="off">` : ''}<div class="field-filter-options">${opts.map((o) => `<label class="filter-option"><input type="checkbox" data-opt="${esc(o)}"${st.values.includes(o) ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div>`;
    } else if (need && t === 'text') val = `<input class="input" data-v="value" aria-label="Valor" value="${esc(st.value)}" autocomplete="off">${st.op === 'anyOf' ? '<div class="field-hint">Valores separados por vírgula ou ponto e vírgula.</div>' : ''}`;
    else if (need && t === 'date' && st.op === 'last') val = `<div class="field-filter-row"><input class="input" data-v="n" inputmode="numeric" aria-label="Quantidade" value="${esc(st.n)}"><select class="select" data-v="unit" aria-label="Unidade">${['dias', 'meses', 'anos'].map((u) => `<option${u === st.unit ? ' selected' : ''}>${u}</option>`).join('')}</select></div>`;
    else if (need && t === 'date') val = st.op === 'between' ? `<div class="field-filter-row">${dateInput('value', 'Data inicial')}${dateInput('value2', 'Data final')}</div>` : dateInput('value', 'Data');
    else if (need && t === 'number') val = st.op === 'between' ? `<div class="field-filter-row"><input class="input" data-v="value" inputmode="decimal" aria-label="De" value="${esc(st.value)}"><input class="input" data-v="value2" inputmode="decimal" aria-label="Até" value="${esc(st.value2)}"></div>` : `<input class="input" data-v="value" inputmode="decimal" aria-label="Valor" value="${esc(st.value)}">`;
    panel.innerHTML = `<div class="field-filter-head">${st.idx == null ? `<button type="button" class="btn ghost icon sm" data-back aria-label="Voltar aos campos">${icon('chevron-left')}</button>` : ''}<b>${esc(d.label)}</b></div>
      <select class="select sm" data-op aria-label="Operador">${FILTER_OPS[t].map(([v, l]) => `<option value="${v}"${v === st.op ? ' selected' : ''}>${l}</option>`).join('')}</select>${val}
      <div class="popover-footer">${st.idx != null ? '<button type="button" class="btn sm ghost" data-del>Remover</button>' : ''}<button type="button" class="btn sm primary" data-apply${valid() ? '' : ' disabled'}>${st.idx != null ? 'Atualizar filtro' : 'Aplicar filtro'}</button></div>`;
    if (setupDateFields) setupDateFields(panel);
  };
  const refreshApply = () => { const b = panel.querySelector('[data-apply]'); if (b) b.disabled = !valid(); };
  const openPanel = (state) => {
    close(); st = state; panel = document.createElement('div'); panel.className = 'popover field-filter-panel open'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Filtro');
    box.append(panel); add.setAttribute('aria-expanded', 'true'); render();
    (panel.querySelector('[data-q]') || panel.querySelector('[data-op]'))?.focus();
    panel.addEventListener('input', (e) => {
      const el = e.target;
      if (el.matches('[data-q]')) { st.q = el.value; render(); const i = panel.querySelector('[data-q]'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); return; }
      if (el.matches('[data-q2]')) { st.q2 = el.value; render(); const i = panel.querySelector('[data-q2]'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); return; }
      if (el.matches('[data-v]')) st[el.dataset.v] = el.dataset.v === 'n' ? el.value.replace(/\D/g, '').slice(0, 4) : el.value;
      if (el.matches('[data-date]')) { const d = parseDate(maskDate(el.value)); const k = el.dataset.date; st[k] = d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : ''; }
      refreshApply();
    });
    panel.addEventListener('change', (e) => {
      const el = e.target;
      if (el.matches('[data-op]')) { st.op = el.value; render(); panel.querySelector('[data-op]').focus(); return; }
      if (el.matches('[data-opt]')) { const o = el.dataset.opt; st.values = el.checked ? [...st.values, o] : st.values.filter((x) => x !== o); refreshApply(); }
      if (el.matches('[data-v="unit"]')) st.unit = el.value;
      if (el.matches('[data-date]')) el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    panel.addEventListener('click', (e) => {
      const fb = e.target.closest('[data-field]');
      if (fb) { const d = fieldOf(fb.dataset.field); Object.assign(st, { step: 'value', key: d.key, op: FILTER_OPS[d.type][0][0], values: [], value: '', value2: '', n: '2', unit: 'anos', q2: '' }); if (d.type === 'date') st.op = 'last'; render(); panel.querySelector('[data-op]').focus(); return; }
      if (e.target.closest('[data-back]')) { st.step = 'field'; render(); panel.querySelector('[data-q]').focus(); return; }
      if (e.target.closest('[data-apply]')) { apply(); return; }
      if (e.target.closest('[data-del]')) { filters.splice(st.idx, 1); chips(); emit(); close(add); }
    });
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !e.target.closest('.calendar')) { e.preventDefault(); close(add); }
      else if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox]):not([data-q]):not([data-q2])')) { e.preventDefault(); apply(); }
    });
  };
  add.setAttribute('aria-haspopup', 'dialog'); add.setAttribute('aria-expanded', 'false');
  add.addEventListener('click', () => (panel && st.idx == null ? close(add) : openPanel({ step: 'field', q: '' })));
  group.addEventListener('click', (e) => {
    const ed = e.target.closest('[data-edit]'), rm = e.target.closest('[data-remove]');
    if (rm) { filters.splice(Number(rm.dataset.remove), 1); chips(); emit(); add.focus(); return; }
    if (ed) { const i = Number(ed.dataset.edit), f = filters[i]; openPanel({ step: 'value', idx: i, key: f.key, op: f.op, values: [...(f.values || [])], value: f.value || '', value2: f.value2 || '', n: f.n || '2', unit: f.unit || 'anos', q2: '' }); }
  });
  document.addEventListener('pointerdown', (e) => { if (panel && !box.contains(e.target)) close(); });
}
// setupFilters() also prepares filters added later by the page
function setupFilters(root = document) { root.querySelectorAll('.field-filter').forEach((b) => { if (b.dataset.grinFilter) return; b.dataset.grinFilter = '1'; setup(b); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupFilters(), { once: true }); else setupFilters();
Object.assign(Grin, { FILTER_OPS, splitValues, matchFilter, filterSummary, setupFilters });
}

// Ícones: troca <i data-icon> pelos desenhos quando a página termina de carregar
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => Grin.paintIcons(), { once: true }); else Grin.paintIcons();
