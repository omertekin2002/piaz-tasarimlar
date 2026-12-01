/* PIAZ tasarım değiştirici
   Sayfa, <script>window.PIAZ_PAGE = { v: 1, page: 'index' }</script> tanımlar ve bu dosyayı yükler.
   Aynı sayfada kalarak tüm tasarımlar arasında geçiş ve mobil önizleme. Önizleme çerçevesi içinde görünmez. */
(function () {
  'use strict';
  var P = window.PIAZ_PAGE;
  if (!P || window.self !== window.top) return;

  var VERSIONS = [
    { v: 1, name: 'Karo' },
    { v: 2, name: 'Taze' },
    { v: 3, name: 'Endeks' },
    { v: 4, name: 'Geometri' },
    { v: 5, name: 'Gece' },
    { v: 6, name: 'Limon' },
    { v: 7, name: 'Safran' },
    { v: 8, name: 'Sabah' },
    { v: 9, name: 'Bostan' },
    { v: 10, name: 'Etiket' },
    { v: 11, name: 'Gül' },
    { v: 12, name: 'Afiş' }
  ];
  var KEY_MIN = 'piaz-switcher-min';

  // Sitenin kökü, bu dosyanın adresinden bulunur; böylece alt klasörde (GitHub Pages) de çalışır.
  var me = document.currentScript || document.querySelector('script[src$="_shared/switcher.js"]');
  var ROOT = me ? me.src.replace(/_shared\/switcher\.js(\?.*)?$/, '') : '/';

  function rel(v, page) {
    return 'v' + v + '/' + (page === 'index' ? '' : page + '.html');
  }
  function url(v, page) {
    return ROOT + rel(v, page);
  }

  var css = '' +
    '#pzs{position:fixed;z-index:2147483000;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;gap:4px;' +
    'padding:4px;border-radius:12px;background:#1c1a18;color:#efe9de;font:500 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;' +
    'box-shadow:0 8px 24px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.08);max-width:calc(100vw - 24px);box-sizing:border-box}' +
    '#pzs *{box-sizing:border-box}' +
    '#pzs a,#pzs button{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:32px;padding:0 12px;border-radius:8px;color:#aaa398;white-space:nowrap;transition:background-color .15s cubic-bezier(.22,1,.36,1),color .15s cubic-bezier(.22,1,.36,1)}' +
    '#pzs a:hover,#pzs button:hover{background:#262421;color:#efe9de}' +
    '#pzs a:focus-visible,#pzs button:focus-visible{outline:2px solid #efe9de;outline-offset:1px}' +
    '#pzs .on{background:#efe9de !important;color:#1c1a18 !important}' +
    '#pzs .n{font-variant-numeric:tabular-nums;color:inherit;opacity:.6}' +
    '#pzs .sep{width:1px;height:16px;background:rgba(239,233,222,.12);margin:0 4px}' +
    '#pzs .ic{width:32px;padding:0}' +
    '#pzs a.v{box-sizing:border-box;min-width:32px;padding:0 8px}' +
    '#pzs a.v .nm{display:none}' +
    '#pzs a.v.on{padding:0 12px}' +
    '#pzs a.v.on .nm{display:inline}' +
    '#pzs .pn{display:none}' +
    '#pzs.min > :not(.tog){display:none !important}' +
    '@media (max-width:860px){#pzs a.v:not(.on),#pzs .mob{display:none}#pzs .pn{display:inline-flex}#pzs{left:auto;right:12px;transform:none;bottom:12px}}';

  function svg(d) {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }
  var IC_GRID = svg('<rect x="4" y="4" width="7" height="7" rx="1"></rect><rect x="13" y="4" width="7" height="7" rx="1"></rect><rect x="4" y="13" width="7" height="7" rx="1"></rect><rect x="13" y="13" width="7" height="7" rx="1"></rect>');
  var IC_MOB = svg('<rect x="7" y="2.5" width="10" height="19" rx="2"></rect><path d="M11 18.5h2"></path>');
  var IC_MIN = svg('<path d="M6 12h12"></path>');
  var IC_OPEN = svg('<path d="M4 7h16M4 12h16M4 17h16"></path>');
  var IC_PREV = svg('<path d="M15 6l-6 6 6 6"></path>');
  var IC_NEXT = svg('<path d="M9 6l6 6-6 6"></path>');

  function build() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var bar = document.createElement('nav');
    bar.id = 'pzs';
    bar.setAttribute('aria-label', 'Tasarım seçimi');

    var i = 0;
    VERSIONS.forEach(function (x, k) { if (x.v === P.v) i = k; });
    var prev = VERSIONS[(i + VERSIONS.length - 1) % VERSIONS.length];
    var next = VERSIONS[(i + 1) % VERSIONS.length];
    var h = '<a href="' + ROOT + '" class="ic" title="Tüm tasarımlar" aria-label="Tüm tasarımlar">' + IC_GRID + '</a>';
    h += '<a class="ic pn" href="' + url(prev.v, P.page) + '" title="Önceki: ' + prev.name + '" aria-label="Önceki tasarım: ' + prev.name + '">' + IC_PREV + '</a>';
    VERSIONS.forEach(function (x) {
      var on = x.v === P.v;
      h += '<a class="v' + (on ? ' on' : '') + '" href="' + url(x.v, P.page) + '" title="' + x.v + ' · ' + x.name + '" aria-label="' + x.v + ' · ' + x.name + '"' +
        (on ? ' aria-current="true"' : '') + '><span class="n">' + x.v + '</span><span class="nm">' + x.name + '</span></a>';
    });
    h += '<a class="ic pn" href="' + url(next.v, P.page) + '" title="Sonraki: ' + next.name + '" aria-label="Sonraki tasarım: ' + next.name + '">' + IC_NEXT + '</a>';
    h += '<span class="sep mob" aria-hidden="true"></span>';
    h += '<a class="ic mob" href="' + ROOT + 'onizleme.html?u=' + encodeURIComponent(rel(P.v, P.page) + location.hash) + '" title="Mobil önizleme" aria-label="Mobil önizleme">' + IC_MOB + '</a>';
    h += '<button type="button" class="ic tog" aria-expanded="true">' + IC_MIN + '</button>';
    bar.innerHTML = h;
    document.body.appendChild(bar);

    var tog = bar.querySelector('.tog');
    function setMin(m) {
      bar.classList.toggle('min', m);
      tog.innerHTML = m ? IC_OPEN : IC_MIN;
      tog.setAttribute('aria-label', m ? 'Tasarım barını aç' : 'Barı küçült');
      tog.title = tog.getAttribute('aria-label');
      tog.setAttribute('aria-expanded', m ? 'false' : 'true');
      try { sessionStorage.setItem(KEY_MIN, m ? '1' : ''); } catch (e) {}
    }
    var startMin = false;
    try { startMin = sessionStorage.getItem(KEY_MIN) === '1'; } catch (e) {}
    setMin(startMin);
    tog.addEventListener('click', function () { setMin(!bar.classList.contains('min')); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
