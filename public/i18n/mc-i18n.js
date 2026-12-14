/**
 * 美创门业全站多语言引擎 (MC I18N Engine)
 * ------------------------------------------------------------------
 * 职责：语言状态管理、地区自动检测、字典查词、DOM 文本与属性替换、语言切换器、跨组件事件。
 * 设计要点：
 *   1. 简体中文为原文，不翻译；英文与繁体中文（香港用语）通过 window.MC_DICT 字典映射。
 *   2. 遍历整个 body 的文本节点做替换，React 首页与静态页共用同一套机制。
 *   3. 用 MutationObserver 监听 DOM 变化：React 因交互（FAQ 展开、菜单等）重渲染后，
 *      新生成的文本节点会被自动重新翻译，避免语言回退。
 *   4. 语言优先级：用户手动选择 > 浏览器地区自动检测 > 默认简体。
 *      用户一旦手动切换（mc_lang_manual=1），刷新后永久尊重手动选择，不再被地区检测覆盖。
 *   5. 原文缓存在文本节点的 _mcOrig 属性上，保证切换可逆、不叠加。
 *   6. 切换时派发 mc:langchange 事件，供需要的地方订阅。
 */
(function () {
  'use strict';

  if (window.MC_I18N) return;

  var LANG_KEY = 'mc_lang';
  var MANUAL_KEY = 'mc_lang_manual';
  var LANGS = ['zh-CN', 'zh-HK', 'en'];
  var LANG_LABELS = { 'zh-CN': '简体', 'zh-HK': '繁體', en: 'EN' };
  var HTML_LANG = { 'zh-CN': 'zh-CN', 'zh-HK': 'zh-Hant-HK', en: 'en' };

  var dict = window.MC_DICT || {};

  /**
   * 根据浏览器语言偏好推断地区。
   * 纯静态站无法获取真实 IP 归属地，故以 navigator.languages / navigator.language 为准。
   * 规则：繁中地区(TW/HK/MO/Hant) → 繁体；其他中文地区 → 简体；英文及其他 → 英文。
   */
  function detectLangByRegion() {
    var langs = [];
    try {
      langs = (navigator.languages && navigator.languages.length)
        ? navigator.languages.slice()
        : [navigator.language || ''];
    } catch (e) {}

    var norm = function (l) { return (l || '').toLowerCase().replace(/_/g, '-'); };

    // 第一轮：中文优先，避免 [en, zh-TW] 这类顺序把中文用户判成英文
    for (var i = 0; i < langs.length; i++) {
      var l = norm(langs[i]);
      if (!l) continue;
      if (l === 'zh-hant' || /^zh-(tw|hk|mo)\b/.test(l)) return 'zh-HK';
      if (/^zh\b/.test(l)) return 'zh-CN';
    }
    // 第二轮：无中文则看英文
    for (var j = 0; j < langs.length; j++) {
      if (/^en\b/.test(norm(langs[j]))) return 'en';
    }
    // 有明确的其他语言（非中文）也用英文
    for (var k = 0; k < langs.length; k++) {
      var x = norm(langs[k]);
      if (x && x.length >= 2) return 'en';
    }
    return 'zh-CN';
  }

  var current = (function () {
    var manual = false;
    var stored = null;
    try {
      manual = localStorage.getItem(MANUAL_KEY) === '1';
      stored = localStorage.getItem(LANG_KEY);
    } catch (e) {}
    if (manual && LANGS.indexOf(stored) !== -1) return stored;
    return detectLangByRegion();
  })();
  if (LANGS.indexOf(current) === -1) current = 'zh-CN';

  // head 原文缓存（用变量而非字符串属性，避免原始类型包装丢失）
  var headCache = { title: null, meta: [], ld: [] };

  function getLang() { return current; }

  function t(text) {
    if (text == null || current === 'zh-CN') return text;
    var d = dict[current];
    if (!d) return text;
    var v = d[text];
    return v == null ? text : v;
  }

  function applyHead() {
    if (headCache.title == null) headCache.title = document.title;
    document.title = t(headCache.title) || document.title;

    var sels = [
      'meta[name="description"]', 'meta[name="keywords"]',
      'meta[property^="og:"]', 'meta[name^="twitter:"]'
    ];
    sels.forEach(function (sel, si) {
      var nodes = document.querySelectorAll(sel);
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        var idx = si + ':' + i;
        var val = el.getAttribute('content');
        if (!val) continue;
        if (headCache.meta[idx] == null) headCache.meta[idx] = val;
        var orig = headCache.meta[idx];
        if (/[\u4e00-\u9fff]/.test(orig)) el.setAttribute('content', t(orig));
      }
    });

    var scripts = document.querySelectorAll('script[type="application/ld+json"]');
    for (var j = 0; j < scripts.length; j++) {
      if (headCache.ld[j] == null) headCache.ld[j] = scripts[j].textContent || '';
      var out = headCache.ld[j].replace(
        /("inLanguage"\s*:\s*)"[^"]*"/g,
        '$1"' + HTML_LANG[current] + '"'
      );
      scripts[j].textContent = out;
    }
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var val = node.nodeValue;
      if (!val || !val.trim()) continue;
      var parent = node.parentElement;
      if (!parent) continue;
      var tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
      if (parent.closest && parent.closest('[data-mc-no-i18n]')) continue;
      if (parent.closest && parent.closest('#mc-lang-switcher')) continue;

      // 若节点已翻译，先按原文还原，保证幂等
      if (node._mcOrig == null) node._mcOrig = val;
      var orig = node._mcOrig;
      var translated = t(orig.trim());
      var lead = orig.match(/^\s*/)[0];
      var trail = orig.match(/\s*$/)[0];
      node.nodeValue = lead + translated + trail;
    }
  }

  function applyToDOM(root) {
    applyHead();
    applyTextNodes(root || document.body || document);
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    current = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
      localStorage.setItem(MANUAL_KEY, '1');
    } catch (e) {}
    document.documentElement.setAttribute('lang', HTML_LANG[lang]);
    applyToDOM(document.body || document);
    updateSwitcher();
    window.dispatchEvent(new CustomEvent('mc:langchange', { detail: { lang: lang } }));
  }

  function injectSwitcher() {
    if (document.getElementById('mc-lang-switcher')) return;
    var box = document.createElement('div');
    box.id = 'mc-lang-switcher';
    box.setAttribute('data-mc-no-i18n', '');
    var globe =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/>' +
      '<path d="M3 12h18M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18"/></svg>';
    box.innerHTML =
      '<button class="mc-ls-toggle" type="button" aria-label="Language" title="Language / 语言">' +
        '<span class="mc-ls-globe">' + globe + '</span><span class="mc-ls-cur">' + LANG_LABELS[current] + '</span>' +
        '<span class="mc-ls-arrow">▾</span>' +
      '</button>' +
      '<div class="mc-ls-menu">' +
        LANGS.map(function (l) {
          return '<button type="button" class="mc-ls-item' + (l === current ? ' active' : '') +
            '" data-mc-lang="' + l + '">' + LANG_LABELS[l] + '</button>';
        }).join('') +
      '</div>';
    document.body.appendChild(box);

    box.querySelector('.mc-ls-toggle').addEventListener('click', function (e) {
      e.stopPropagation();
      box.classList.toggle('open');
    });
    box.querySelectorAll('.mc-ls-item').forEach(function (item) {
      item.addEventListener('click', function (e) {
        e.stopPropagation();
        setLang(item.getAttribute('data-mc-lang'));
        box.classList.remove('open');
      });
    });
    document.addEventListener('click', function () { box.classList.remove('open'); });
  }

  function updateSwitcher() {
    var box = document.getElementById('mc-lang-switcher');
    if (!box) return;
    var cur = box.querySelector('.mc-ls-cur');
    if (cur) cur.textContent = LANG_LABELS[current];
    box.querySelectorAll('.mc-ls-item').forEach(function (item) {
      item.classList.toggle('active', item.getAttribute('data-mc-lang') === current);
    });
  }

  function injectStyle() {
    if (document.getElementById('mc-i18n-style')) return;
    var css =
      '#mc-lang-switcher{position:fixed;top:14px;right:14px;z-index:9999;font-family:inherit;' +
      'display:flex;flex-direction:column;align-items:flex-end;gap:6px;}' +
      '#mc-lang-switcher .mc-ls-toggle{display:flex;align-items:center;gap:6px;background:#4E342E;' +
      'border:1px solid #B8860B;border-radius:999px;padding:6px 12px;cursor:pointer;' +
      'box-shadow:0 2px 10px rgba(0,0,0,.22);font-size:12px;font-weight:500;color:#E9C46A;' +
      'letter-spacing:.02em;transition:background .2s,border-color .2s;}' +
      '#mc-lang-switcher .mc-ls-toggle:hover{background:#5d4037;border-color:#E9C46A;}' +
      '#mc-lang-switcher .mc-ls-globe{display:flex;align-items:center;color:#E9C46A;}' +
      '#mc-lang-switcher .mc-ls-arrow{font-size:9px;color:#E9C46A;line-height:1;margin-left:1px;}' +
      '#mc-lang-switcher .mc-ls-menu{display:none;flex-direction:column;gap:2px;background:#4E342E;' +
      'border:1px solid #B8860B;border-radius:12px;padding:6px;min-width:104px;' +
      'box-shadow:0 8px 26px rgba(0,0,0,.28);}' +
      '#mc-lang-switcher.open .mc-ls-menu{display:flex;}' +
      '#mc-lang-switcher .mc-ls-item{border:0;background:transparent;border-radius:8px;padding:8px 14px;' +
      'cursor:pointer;font-size:13px;color:#D9C7B4;text-align:left;white-space:nowrap;font-family:inherit;' +
      'transition:background .15s,color .15s;}' +
      '#mc-lang-switcher .mc-ls-item:hover{background:rgba(233,196,106,.15);color:#E9C46A;}' +
      '#mc-lang-switcher .mc-ls-item.active{background:#B8860B;color:#fff;font-weight:500;}' +

      /* 英文首页 Hero 标题响应式修正：仅英文生效，切回中文自动失效 */
      'html[lang="en"] h1.font-serif{font-size:clamp(26px,7vw,33px)!important;' +
      'line-height:1.16!important;letter-spacing:-0.02em!important;}' +
      'html[lang="en"] h1.font-serif .text-brand-accent{margin-right:.22em!important;}' +
      '@media(min-width:768px){' +
      'html[lang="en"] h1.font-serif{font-size:48px!important;line-height:1.14!important;}' +
      '}';
    var style = document.createElement('style');
    style.id = 'mc-i18n-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  /** 监听 React 交互导致的 DOM 变化，防抖后重新应用翻译 */
  function observeDOM() {
    if (current === 'zh-CN' || !window.MutationObserver) return;
    var timer = null;
    var observer = new MutationObserver(function () {
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        observer.takeRecords();
        applyTextNodes(document.body);
      }, 60);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function init() {
    document.documentElement.setAttribute('lang', HTML_LANG[current]);
    injectStyle();
    injectSwitcher();
    applyToDOM(document.body || document);
    observeDOM();
    // 语言切换后启动监听（首次为简体时无需监听）
    window.addEventListener('mc:langchange', observeDOM);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.MC_I18N = {
    getLang: getLang,
    setLang: setLang,
    detectLangByRegion: detectLangByRegion,
    t: t,
    applyToDOM: applyToDOM,
    LANGS: LANGS
  };
})();
