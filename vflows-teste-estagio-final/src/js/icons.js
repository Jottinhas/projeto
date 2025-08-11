// icons.js - runtime fallback for Fluig icon fonts
// If Fluig fonts (flaticon/fluigicon) are not available (blocked/CORS),
// we render inline SVGs so icons always appear.

const Icons = (function(){
  let fontChecked = false;
  let fontAvailable = false;

  function checkFontAvailable(){
    if (fontChecked) return fontAvailable;
    fontChecked = true;
    try {
      const test = document.createElement('span');
      test.className = 'flaticon flaticon-trash icon-sm';
      test.style.position = 'absolute';
      test.style.opacity = '0';
      test.style.pointerEvents = 'none';
      document.body.appendChild(test);
      // Inspect the generated content of :before
      const content = window.getComputedStyle(test, '::before').getPropertyValue('content');
      document.body.removeChild(test);
      fontAvailable = !!content && content !== 'none' && content !== '""';
    } catch(e) {
      fontAvailable = false;
    }
    return fontAvailable;
  }

  function wrapFontIcon(classNames){
    return `<span class="${classNames} icon-sm" aria-hidden="true"></span>`;
  }

  // Minimal inline SVGs (solid style)
  const svgs = {
    trash: '<svg viewBox="0 0 448 512" width="18" height="18" fill="#fff" aria-hidden="true"><path d="M135.2 17.7L121 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H327l-14.2-14.3C305.2 6.3 294.6 0 283.2 0H164.8c-11.4 0-22 6.3-29.6 17.7zM53.2 467c1.7 25.7 23.1 45 48.8 45H346c25.7 0 47.1-19.3 48.8-45L416 128H32l21.2 339z"/></svg>',
    eye: '<svg viewBox="0 0 576 512" width="18" height="18" fill="#fff" aria-hidden="true"><path d="M572.5 241.4C518.3 135.5 407.5 64 288 64S57.7 135.5 3.5 241.4a48.07 48.07 0 000 29.1C57.7 376.5 168.5 448 288 448s230.3-71.5 284.5-177.4a48.07 48.07 0 000-29.2zM288 400c-70.7 0-128-57.3-128-128S217.3 144 288 144s128 57.3 128 128-57.3 128-128 128zm0-208a80 80 0 1080 80 80 80 0 00-80-80z"/></svg>',
    archive: '<svg viewBox="0 0 512 512" width="28" height="28" fill="#3b5bdb" aria-hidden="true"><path d="M32 32C14.3 32 0 46.3 0 64v64c0 17.7 14.3 32 32 32h448c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32H32zm32 160v224c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V192H64zm96 80a16 16 0 0116-16h160a16 16 0 010 32H176a16 16 0 01-16-16z"/></svg>',
    paperclip: '<svg viewBox="0 0 512 512" width="16" height="16" fill="#fff" aria-hidden="true"><path d="M43 466.5c-57.3-57.3-57.3-150.2 0-207.5L244.3 57.8c43-43 112.7-43 155.7 0s43 112.7 0 155.7L234 380.5c-28.7 28.7-75.3 28.7-104 0s-28.7-75.3 0-104l158.6-158.6c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9L164 310.4c-9.9 9.9-9.9 26 0 35.9s26 9.9 35.9 0L410 136.2c24.1-24.1 24.1-63.2 0-87.3s-63.2-24.1-87.3 0L121.6 249.9c-38.1 38.1-38.1 100 0 138.1s100 38.1 138.1 0L430 217.7c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3L305 433.4c-57.3 57.3-150.2 57.3-207.5 0z"/></svg>'
  };

  function svg(name){ return `<span class="icon-svg" aria-hidden="true">${svgs[name]}</span>`; }

  function icon(name, fontClasses){
    if (checkFontAvailable()) return wrapFontIcon(fontClasses);
    return svg(name);
  }

  return {
    trash: () => icon('trash', 'flaticon flaticon-trash'),
    eye: () => icon('eye', 'flaticon flaticon-eye-open'),
    archive: () => icon('archive', 'flaticon flaticon-archive'),
    paperclip: () => icon('paperclip', 'flaticon flaticon-paperclip')
  };
})();



