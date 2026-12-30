const paths={
  seat:'<path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M5 18v2m14-2v2"/><path d="M7 14v-2a2.5 2.5 0 0 0-5 0v3a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-3a2.5 2.5 0 0 0-5 0v2Z"/>',
  tumbler:'<path d="M3 4h18l-2 15a2 2 0 0 1-2 1.7H7A2 2 0 0 1 5 19L3 4Zm1.5 8h4m7 0h4m-13 5.5h11"/><rect x="9" y="8.5" width="6" height="6" rx="1" transform="rotate(22 12 11.5)"/>',
  settings:'<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/>',
  play:'<path d="M7 4 20 12 7 20Z" fill="currentColor" stroke="none"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.3 3.3 0 0 1 0 6.3M18 14a5.5 5.5 0 0 1 4 5.4"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',
  hanger:'<path d="M9.3 6a2.7 2.7 0 1 1 3.4 2.6c-.7.2-.7.7-.7 1.8L2.5 17a1.2 1.2 0 0 0 .7 2h17.6a1.2 1.2 0 0 0 .7-2L12 10.4"/>',
  next:'<path d="m9 6 6 6-6 6"/>',prev:'<path d="m15 6-6 6 6 6"/>',
  arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
  keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M5 12h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M8 15.4h8"/>',
  dice:'<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(-12 12 12)"/><g fill="currentColor" stroke="none" transform="rotate(-12 12 12)"><circle cx="8" cy="8" r="1.3"/><circle cx="16" cy="16" r="1.3"/><circle cx="8" cy="16" r="1.3"/><circle cx="16" cy="8" r="1.3"/><circle cx="12" cy="12" r="1.3"/></g>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',
  night:'<path d="M20.9 14.2A9.2 9.2 0 0 1 9.8 3.1a9.1 9.1 0 1 0 11.1 11.1Z"/><path d="M17 3v5m-2.5-2.5h5"/>',
  day:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.5v3m0 15v3M1.5 12h3m15 0h3M4.6 4.6l2.1 2.1m10.6 10.6 2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',
  sound:'<path d="M11 4 5 9H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  muted:'<path d="M11 4 5 9H2v6h3l6 5ZM16 9l6 6m-6 0 6-6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  rotate:'<path d="M7.5 6.5C4.3 7.3 2 9 2 11s2 3.6 5.5 4.4m9-8.8C19.7 7.3 22 9 22 11c0 3-4.4 5-10 5m2.8-3.1L11.6 16l3.2 3.1"/>',
  smoke:'<path d="M2 14h15v4H2zm4 0v4m14-4v4M16 4c-2 2-1 4 1 4s3 1 3 3m-1-8c0 3 3 2 3 6"/>',
  camera:'<rect x="2" y="6" width="20" height="14" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4"/>',
  eye:'<path d="M1 12c3-5 6-7 11-7s8 2 11 7c-3 5-6 7-11 7S4 17 1 12Z"/><circle cx="12" cy="12" r="3.1"/>',
  cue:'<path d="M19.7 2.8 3 18l3 3L21.2 4.3Zm-12 11 2.4 2.5"/><circle cx="17.5" cy="17.5" r="3.5"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.4 8.6a2.7 2.7 0 1 1 4 2.8c-1.5.8-1.5 1.3-1.5 2.1M12 17h.01"/>',
  reset:'<path d="M4 10a8.5 8.5 0 1 1 1.5 8M4 4v6h6"/>',
  more:'<path d="M4 12h.1m7.9 0h.1m7.9 0h.1" stroke-width="4"/>',
  map:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="1.6"/><path d="M15 10h.2M18 12h.2M15 14h.2"/>',
  fast:'<path d="m2 5 9 7-9 7Zm10 0 9 7-9 7Z"/>',
  save:'<path d="M4 6v14h16V6l-3-3H4Zm4-3v6h8V3M8 20v-7h8v7"/>',
  down:'<path d="M6 9l6 6 6-6"/>',up:'<path d="M6 15l6-6 6 6"/>'
};
export const icon=name=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
export function putIcons(root=document){
  root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)});
}
