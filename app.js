/* 2027 소원나무 — static app (no server, no external requests, localStorage only) */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Constants
   * ------------------------------------------------------------------ */

  var SITE_HOST = 'dugi004-star.github.io/wish-tree-2027';
  var STORAGE_KEY = 'wishTree2027.v1';
  var WISH_MAX = 40;
  var MAX_STAGE = 7;
  var CARD_W = 1080;
  var CARD_H = 1920;
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var CARD_FONT = '"WishTree Sans", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif';

  var CATEGORY_ORDER = ['wealth', 'health', 'pass', 'love', 'other'];

  var CATEGORIES = {
    wealth: {
      key: 'wealth',
      name: '재물',
      treeName: '황금 열매 나무',
      cardTitle: '재물 나무',
      motto: '돈이 열리는 게 아니라, 습관이 열려요',
      accent: '#D08B0E',
      accentStrong: '#9A5B00',
      sky: ['#FFFBF0', '#FFE4A8'],
      stageNames: ['새싹', '두 잎 새싹', '어린 줄기', '가지', '무성한 나무', '꽃봉오리', '황금 열매'],
      palette: {
        leaf: ['#4F9D5E', '#69B970', '#8FD188', '#3B7F4D'],
        leafLight: '#B4E3AC',
        trunk: '#8C5B3B',
        trunkDark: '#6B4429',
        ground: ['#F1E3C2', '#DDC793'],
        bloom: ['#FFD666', '#FFBE3B'],
        bloomCore: '#FFF4C8',
        bloomStroke: '#D99400',
        fruit: ['#FFC23A', '#F0A400'],
        fruitHi: '#FFF2C2',
        spark: '#FFC93C',
        sun: '#FFD666'
      }
    },
    health: {
      key: 'health',
      name: '건강',
      treeName: '소나무',
      cardTitle: '건강 나무',
      motto: '천천히, 오래 푸르게',
      accent: '#2F9E6B',
      accentStrong: '#1B7450',
      sky: ['#F5FBF7', '#C9EAD9'],
      stageNames: ['새싹', '두 잎 새싹', '어린 줄기', '가지', '무성한 나무', '솔방울', '늘푸른 소나무'],
      palette: {
        leaf: ['#2F8763', '#3F9E76', '#5BB88E', '#236B4F'],
        leafLight: '#9ADBB9',
        trunk: '#8A5A44',
        trunkDark: '#6B4232',
        ground: ['#DCEFD9', '#C5E1C2'],
        bloom: ['#F4E3AE', '#E8C877'],
        bloomCore: '#FFF7DE',
        bloomStroke: '#B88A2C',
        fruit: ['#F4E3AE', '#D9B65C'],
        fruitHi: '#FFF7DE',
        cone: ['#A56A3E', '#7E4E2C'],
        candle: '#D9F0C4',
        spark: '#FFD666',
        sun: '#BFE8D0'
      }
    },
    pass: {
      key: 'pass',
      name: '합격',
      treeName: '벚꽃 나무',
      cardTitle: '합격 나무',
      motto: '피는 날은 정해져 있어요',
      accent: '#E5568C',
      accentStrong: '#BE2F68',
      sky: ['#FFF8FB', '#FFD1E1'],
      stageNames: ['새싹', '두 잎 새싹', '어린 줄기', '가지', '무성한 나무', '벚꽃 봉오리', '벚꽃 만개'],
      palette: {
        leaf: ['#5EAF72', '#79C287', '#9AD6A2', '#478F58'],
        leafLight: '#C6E9C9',
        trunk: '#6B4A44',
        trunkDark: '#523631',
        ground: ['#E3F1DE', '#CDE6C6'],
        bloom: ['#FFC2D6', '#FF9DBC', '#FFE1EB'],
        bloomCore: '#FFF3F7',
        bloomStroke: '#E8608F',
        fruit: ['#FFC2D6', '#F58FB2'],
        fruitHi: '#FFF3F7',
        spark: '#FFD3E1',
        sun: '#FFD3E1'
      }
    },
    love: {
      key: 'love',
      name: '연애',
      treeName: '복숭아꽃 나무',
      cardTitle: '연애 나무',
      motto: '봄은 먼저 피는 쪽이 이겨요',
      accent: '#F2744B',
      accentStrong: '#C2492A',
      sky: ['#FFF9F5', '#FFD3BE'],
      stageNames: ['새싹', '두 잎 새싹', '어린 줄기', '가지', '무성한 나무', '복숭아꽃 봉오리', '복숭아꽃 만개'],
      palette: {
        leaf: ['#66AA66', '#80BE7B', '#A0D39A', '#4E8B55'],
        leafLight: '#CDE9C4',
        trunk: '#8A5A44',
        trunkDark: '#6B4232',
        ground: ['#E7F1DD', '#D3E7C5'],
        bloom: ['#FFA48C', '#FF7F66', '#FFC9B8'],
        bloomCore: '#FFF0E8',
        bloomStroke: '#D9583B',
        fruit: ['#FFA57F', '#F58460'],
        fruitHi: '#FFE6D8',
        spark: '#FFC0A8',
        sun: '#FFD0BC'
      }
    },
    other: {
      key: 'other',
      name: '기타',
      treeName: '느티나무',
      cardTitle: '소원 나무',
      motto: '이름 없는 소원이 제일 크게 자라요',
      accent: '#5C9D64',
      accentStrong: '#3C7550',
      sky: ['#F5FAF3', '#CFE8C7'],
      stageNames: ['새싹', '두 잎 새싹', '어린 줄기', '가지', '무성한 나무', '꽃봉오리', '소원 열매'],
      palette: {
        leaf: ['#5B9D62', '#76B677', '#95CD90', '#467F53'],
        leafLight: '#C6E4BD',
        trunk: '#7C5A3F',
        trunkDark: '#5F4330',
        ground: ['#E0EFD9', '#C8E2BE'],
        bloom: ['#FFF0B8', '#FFE08A'],
        bloomCore: '#FFFBE8',
        bloomStroke: '#D8A93A',
        fruit: ['#FFD666', '#E9B33C'],
        fruitHi: '#FFF7D6',
        spark: '#FFC93C',
        sun: '#FFE7A3'
      }
    }
  };

  var STAGE_LINES = [
    '씨앗이 땅에 닿았어요. 시작이 반이에요.',
    '새 잎이 두 장! 한 뼘 자랐어요.',
    '줄기가 서요. 꾸준함이 생겼어요.',
    '가지를 뻗었어요. 모습이 그려져요.',
    '무성해졌어요. 매일 온 덕분이에요.',
    '꽃봉오리가 맺혔어요. 곧 피어요.',
    '열매가 열렸어요. 끝까지 키웠어요.'
  ];

  var CHEERS = [
    { main: '꼭 이루어질 거야!', sub: '내가 물 한 방울 보탰어' },
    { main: '천천히 가도 괜찮아', sub: '내가 응원할게' },
    { main: '2027년, 네 소원이 활짝 열릴 거야', sub: '행운을 빌어' }
  ];

  var URL_RE = /(https?:\/\/|www\.|(?:[a-z0-9-]+\.)+(?:com|net|org|kr|io|co|me|app|xyz|ly|gl|be|gg|tv|cc|to|shop|store|site|online|link|info|biz|dev|ai)\b)/i;
  var PHONE_RE = /(?:01\d[-. ]?\d{3,4}[-. ]?\d{4}|\d{7,})/;
  var BAD_WORDS = ['씨발', '시발', '씨빨', '씨팔', '개새끼', '새끼', '병신', 'ㅂㅅ', '지랄', '좆', '좃', '존나', '엠창', '느금마', '애미', '애비', 'fuck', 'shit', 'bitch', 'asshole', 'bastard'];

  /* ------------------------------------------------------------------ *
   *  Tiny DOM helpers (text only — never markup strings)
   * ------------------------------------------------------------------ */

  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');
  var modalRoot = document.getElementById('modal-root');

  function clear(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function applyAttrs(el, attrs) {
    if (!attrs) return;
    var keys = Object.keys(attrs);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var v = attrs[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'on') {
        var evs = Object.keys(v);
        for (var j = 0; j < evs.length; j++) el.addEventListener(evs[j], v[evs[j]]);
      } else if (k === 'dataset') {
        var ds = Object.keys(v);
        for (var d = 0; d < ds.length; d++) el.dataset[ds[d]] = v[ds[d]];
      } else if (k === 'disabled' || k === 'hidden' || k === 'checked' || k === 'value' || k === 'selected') {
        el[k] = v === true ? true : v;
      } else {
        el.setAttribute(k, v === true ? '' : String(v));
      }
    }
  }

  function appendChildren(el, children) {
    for (var i = 0; i < children.length; i++) {
      var c = children[i];
      if (c === null || c === undefined || c === false) continue;
      if (Array.isArray(c)) appendChildren(el, c);
      else if (c instanceof Node) el.appendChild(c);
      else el.appendChild(document.createTextNode(String(c)));
    }
  }

  function h(tag, attrs) {
    var el = document.createElement(tag);
    applyAttrs(el, attrs);
    appendChildren(el, Array.prototype.slice.call(arguments, 2));
    return el;
  }

  /* SVG builders */

  function s(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var v = attrs[keys[i]];
        if (v === null || v === undefined || v === false) continue;
        el.setAttribute(keys[i], String(v));
      }
    }
    return el;
  }

  function sa(parent, tag, attrs) {
    var el = s(tag, attrs);
    parent.appendChild(el);
    return el;
  }

  /* ------------------------------------------------------------------ *
   *  SVG trees — 5 categories × 7 growth stages (vector, no bitmaps)
   * ------------------------------------------------------------------ */

  function puff(parent, cx, cy, r, fill, opacity) {
    var a = { cx: cx, cy: cy, r: r, fill: fill };
    if (opacity !== undefined) a.opacity = opacity;
    return sa(parent, 'circle', a);
  }

  function ell(parent, cx, cy, rx, ry, fill, rot, opacity) {
    var a = { cx: cx, cy: cy, rx: rx, ry: ry, fill: fill };
    if (rot) a.transform = 'rotate(' + rot + ' ' + cx + ' ' + cy + ')';
    if (opacity !== undefined) a.opacity = opacity;
    return sa(parent, 'ellipse', a);
  }

  function sparkle(parent, cx, cy, r, fill, opacity) {
    var k = r * 0.3;
    var d = 'M ' + cx + ' ' + (cy - r) +
      ' Q ' + (cx + k) + ' ' + (cy - k) + ' ' + (cx + r) + ' ' + cy +
      ' Q ' + (cx + k) + ' ' + (cy + k) + ' ' + cx + ' ' + (cy + r) +
      ' Q ' + (cx - k) + ' ' + (cy + k) + ' ' + (cx - r) + ' ' + cy +
      ' Q ' + (cx - k) + ' ' + (cy - k) + ' ' + cx + ' ' + (cy - r) + ' Z';
    return sa(parent, 'path', { d: d, fill: fill, opacity: opacity === undefined ? 1 : opacity });
  }

  function heartShape(parent, cx, cy, r, fill, opacity) {
    var d = 'M ' + cx + ' ' + (cy + r) +
      ' C ' + (cx - r * 1.5) + ' ' + cy + ', ' + (cx - r * 0.8) + ' ' + (cy - r * 1.2) + ', ' + cx + ' ' + (cy - r * 0.35) +
      ' C ' + (cx + r * 0.8) + ' ' + (cy - r * 1.2) + ', ' + (cx + r * 1.5) + ' ' + cy + ', ' + cx + ' ' + (cy + r) + ' Z';
    return sa(parent, 'path', { d: d, fill: fill, opacity: opacity === undefined ? 1 : opacity });
  }

  function blossom(parent, cx, cy, r, petal, core) {
    for (var i = 0; i < 5; i++) {
      var a = (-90 + i * 72) * Math.PI / 180;
      puff(parent, +(cx + Math.cos(a) * r * 0.62).toFixed(1), +(cy + Math.sin(a) * r * 0.62).toFixed(1), +(r * 0.5).toFixed(1), petal);
    }
    puff(parent, cx, cy, +(r * 0.36).toFixed(1), core);
  }

  function fruitShape(parent, x, y, r, fill, hi) {
    sa(parent, 'circle', { cx: x, cy: y + 1.5, r: r, fill: '#7A4A00', opacity: '.18' });
    sa(parent, 'circle', { cx: x, cy: y, r: r, fill: fill });
    sa(parent, 'circle', { cx: +(x - r * 0.32).toFixed(1), cy: +(y - r * 0.34).toFixed(1), r: +(r * 0.3).toFixed(1), fill: hi, opacity: '.95' });
    sa(parent, 'path', { d: 'M' + x + ' ' + (y - r + 1) + ' q 1 -4 5 -6', stroke: '#7A5636', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' });
  }

  function pinePad(parent, cx, cy, rx, ry, fill, hi) {
    ell(parent, cx, cy, rx, ry, fill);
    puff(parent, +(cx - rx * 0.52).toFixed(1), +(cy - ry * 0.05).toFixed(1), +(ry * 0.86).toFixed(1), fill);
    puff(parent, +(cx + rx * 0.5).toFixed(1), +(cy - ry * 0.02).toFixed(1), +(ry * 0.8).toFixed(1), fill);
    puff(parent, +(cx - rx * 0.18).toFixed(1), +(cy - ry * 0.28).toFixed(1), +(ry * 0.82).toFixed(1), fill);
    puff(parent, +(cx + rx * 0.2).toFixed(1), +(cy - ry * 0.24).toFixed(1), +(ry * 0.78).toFixed(1), fill);
    if (hi) ell(parent, +(cx - rx * 0.16).toFixed(1), +(cy - ry * 0.5).toFixed(1), +(rx * 0.42).toFixed(1), +(ry * 0.24).toFixed(1), hi, 0, 0.7);
  }

  function pineCandle(parent, x, y, P) {
    ell(parent, x, y, 4, 10, P.candle);
    ell(parent, x, y - 4, 2.4, 4, '#FFFFFF', 0, 0.55);
  }

  function pineCone(parent, x, y, P) {
    ell(parent, x, y, 6.5, 9.5, P.cone[0]);
    sa(parent, 'path', { d: 'M' + (x - 4) + ' ' + (y - 3) + ' q 4 3 8 0 M' + (x - 4) + ' ' + (y + 2) + ' q 4 3 8 0', stroke: P.cone[1], 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' });
  }

  function grassTuft(parent, x, y, P) {
    sa(parent, 'path', {
      d: 'M' + x + ' ' + y + ' q 1 -9 5 -12 M' + (x + 5) + ' ' + y + ' q 1 -7 6 -9 M' + (x + 10) + ' ' + y + ' q 0 -6 4 -8',
      stroke: P.leaf[3], 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', opacity: '.5'
    });
  }

  function drawSprout(g, cat, stage) {
    var P = cat.palette;
    var c = P.leaf;
    if (stage === 1) {
      sa(g, 'path', { d: 'M138 276 C 144 266 156 262 164 267 C 158 276 146 279 138 276 Z', fill: '#A97B50' });
      sa(g, 'path', { d: 'M182 276 C 176 266 164 262 156 267 C 162 276 174 279 182 276 Z', fill: '#BE8F60' });
      sa(g, 'path', { d: 'M160 270 C 157 256 163 248 160 236', stroke: c[3], 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });
      ell(g, 149, 240, 12, 6.5, c[1], -32);
      ell(g, 171, 234, 12, 6.5, c[0], 32);
      ell(g, 160, 225, 5.5, 9, c[2], 4);
      sparkle(g, 133, 220, 5.5, P.spark);
      sparkle(g, 190, 214, 4.5, P.spark);
    } else {
      sa(g, 'path', { d: 'M160 272 C 154 248 166 228 160 204', stroke: c[3], 'stroke-width': 5.5, fill: 'none', 'stroke-linecap': 'round' });
      ell(g, 143, 212, 17, 9, c[0], -30);
      ell(g, 177, 210, 17, 9, c[1], 30);
      ell(g, 147, 234, 11, 6.5, c[2], -28);
      ell(g, 173, 233, 11, 6.5, c[1], 28);
      ell(g, 160, 196, 6, 10.5, c[0], 0);
      sparkle(g, 123, 198, 5, P.spark);
      sparkle(g, 196, 194, 4.5, P.spark);
    }
  }

  function drawSapling(g, cat) {
    var P = cat.palette;
    var c = P.leaf;
    sa(g, 'path', { d: 'M153 276 C 158 262 158 246 157 230 L 163 230 C 162 246 162 262 167 276 Z', fill: P.trunk });
    sa(g, 'path', { d: 'M160 228 C 158 208 163 190 160 164', stroke: P.trunk, 'stroke-width': 5.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 216 C 150 208 143 202 136 192', stroke: P.trunk, 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 206 C 170 198 177 192 183 182', stroke: P.trunk, 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' });
    ell(g, 136, 190, 16, 8.5, c[0], -38);
    ell(g, 184, 180, 16, 8.5, c[1], 36);
    ell(g, 146, 210, 13, 7, c[2], -28);
    ell(g, 174, 202, 13, 7, c[1], 26);
    ell(g, 160, 158, 10, 15, c[1], 6);
    ell(g, 150, 236, 10, 5.5, c[3], -30);
    ell(g, 171, 246, 10, 5.5, c[0], 28);
    sparkle(g, 117, 168, 4.5, P.spark);
  }

  function drawYoungTree(g, cat) {
    var P = cat.palette;
    var c = P.leaf;
    sa(g, 'path', { d: 'M160 238 C 142 226 128 212 116 194', stroke: P.trunk, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 234 C 178 222 194 208 204 192', stroke: P.trunk, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 226 C 158 208 162 192 160 174', stroke: P.trunk, 'stroke-width': 5.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M150 276 C 156 262 156 248 157 232 L 163 232 C 164 248 164 262 170 276 Z', fill: P.trunk });
    puff(g, 112, 184, 22, c[1]);
    puff(g, 98, 196, 12, c[3]);
    puff(g, 208, 182, 22, c[0]);
    puff(g, 222, 194, 12, c[1]);
    puff(g, 160, 164, 26, c[1]);
    puff(g, 142, 150, 15, c[2]);
    puff(g, 178, 148, 15, c[0]);
    puff(g, 128, 180, 12, c[2]);
    puff(g, 192, 178, 12, c[2]);
    puff(g, 108, 176, 8, c[2], 0.9);
    puff(g, 204, 174, 8, c[2], 0.8);
    sparkle(g, 160, 112, 5.5, P.spark);
    sparkle(g, 88, 162, 4.5, P.spark);
  }

  function drawWealth(g, cat, stage) {
    var P = cat.palette;
    var c = P.leaf;
    if (stage === 7) sa(g, 'circle', { cx: 160, cy: 170, r: 98, fill: '#FFE9A8', opacity: '.5' });
    sa(g, 'path', { d: 'M142 277 C 152 262 151 244 153 220 L 167 220 C 169 244 168 262 178 277 Z', fill: P.trunk });
    sa(g, 'path', { d: 'M160 232 C 146 224 134 214 122 202', stroke: P.trunk, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 228 C 174 220 186 210 198 198', stroke: P.trunk, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' });
    puff(g, 160, 168, 60, c[0]);
    puff(g, 112, 192, 40, c[1]);
    puff(g, 208, 190, 40, c[1]);
    puff(g, 130, 138, 40, c[2]);
    puff(g, 190, 136, 40, c[2]);
    puff(g, 160, 116, 36, c[1]);
    puff(g, 94, 170, 22, c[2]);
    puff(g, 226, 170, 22, c[0]);
    puff(g, 138, 208, 26, c[3]);
    puff(g, 182, 208, 26, c[3]);
    puff(g, 124, 132, 18, P.leafLight, 0.55);
    puff(g, 190, 124, 13, P.leafLight, 0.5);
    puff(g, 110, 186, 10, P.leafLight, 0.4);
    ell(g, 176, 196, 7, 4, c[3], 30, 0.55);
    ell(g, 138, 166, 7, 4, c[3], -30, 0.5);
    if (stage === 5) {
      sparkle(g, 100, 134, 5, P.spark);
      sparkle(g, 230, 142, 4.5, P.spark);
      return;
    }
    if (stage === 6) {
      var buds = [[120, 158], [196, 148], [142, 190], [184, 186], [214, 168], [104, 176]];
      for (var i = 0; i < buds.length; i++) {
        ell(g, buds[i][0], buds[i][1], 6.5, 9, P.bloom[0]);
        sa(g, 'ellipse', { cx: buds[i][0], cy: buds[i][1], rx: 6.5, ry: 9, fill: 'none', stroke: P.bloomStroke, 'stroke-width': 1.8 });
        sa(g, 'path', { d: 'M' + buds[i][0] + ' ' + (buds[i][1] - 8) + ' q 2 -5 6 -6', stroke: P.bloomStroke, 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' });
      }
      blossom(g, 136, 150, 11, P.bloom[0], P.bloomCore);
      blossom(g, 190, 166, 10, P.bloom[0], P.bloomCore);
      blossom(g, 160, 104, 10, P.bloom[1], P.bloomCore);
      sparkle(g, 96, 134, 5.5, P.spark);
      sparkle(g, 232, 140, 5, P.spark);
      sparkle(g, 160, 72, 5, P.spark);
      return;
    }
    // stage 7 — golden fruit tree
    var fruits = [[112, 196, 11], [136, 144, 10], [186, 130, 11], [160, 116, 10], [210, 186, 11], [160, 176, 12], [142, 180, 10], [190, 166, 10], [120, 164, 10], [204, 150, 10], [156, 212, 10]];
    for (var f = 0; f < fruits.length; f++) fruitShape(g, fruits[f][0], fruits[f][1], fruits[f][2], P.fruit[0], P.fruitHi);
    blossom(g, 126, 146, 9, P.bloom[0], P.bloomCore);
    blossom(g, 194, 144, 9, P.bloom[0], P.bloomCore);
    blossom(g, 172, 198, 8, P.bloom[0], P.bloomCore);
    sparkle(g, 84, 124, 8, P.spark);
    sparkle(g, 238, 134, 7, P.spark);
    sparkle(g, 146, 78, 7, P.spark);
    sparkle(g, 208, 96, 5.5, P.spark);
    sparkle(g, 74, 208, 5.5, P.spark);
    sparkle(g, 248, 202, 5.5, P.spark);
    sparkle(g, 160, 56, 8, P.spark);
  }

  function drawHealth(g, cat, stage) {
    var P = cat.palette;
    var c = P.leaf;
    if (stage === 7) sa(g, 'circle', { cx: 160, cy: 162, r: 98, fill: '#E6F8EE', opacity: '.8' });
    sa(g, 'path', { d: 'M155 277 C 151 252 161 232 156 210 C 153 196 158 178 159 160', stroke: P.trunk, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M157 230 C 138 224 124 214 112 202', stroke: P.trunk, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M158 218 C 178 212 194 202 208 190', stroke: P.trunk, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M157 196 C 174 190 186 180 194 168', stroke: P.trunk, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M158 190 C 144 184 132 176 122 166', stroke: P.trunk, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
    var pads;
    if (stage === 7) {
      pads = [
        [160, 218, 78, 22, c[0]], [96, 206, 34, 14, c[1]], [224, 204, 34, 14, c[0]],
        [116, 182, 42, 16, c[1]], [204, 180, 42, 16, c[1]],
        [160, 156, 50, 18, c[0]], [160, 124, 36, 15, c[1]], [160, 98, 26, 12, c[2]]
      ];
    } else {
      pads = [
        [160, 218, 72, 21, c[0]], [116, 184, 40, 16, c[1]], [204, 182, 40, 16, c[1]],
        [160, 152, 46, 17, c[0]], [160, 120, 32, 14, c[1]], [160, 94, 24, 11, c[2]]
      ];
    }
    for (var i = 0; i < pads.length; i++) {
      pinePad(g, pads[i][0], pads[i][1], pads[i][2], pads[i][3], pads[i][4], i < 2 ? P.leafLight : null);
    }
    if (stage === 5) {
      sparkle(g, 104, 130, 5, P.spark);
      sparkle(g, 224, 126, 4.5, P.spark);
      return;
    }
    if (stage === 6) {
      pineCandle(g, 128, 162, P);
      pineCandle(g, 192, 158, P);
      pineCandle(g, 146, 128, P);
      pineCandle(g, 176, 124, P);
      pineCandle(g, 160, 96, P);
      pineCone(g, 182, 208, P);
      pineCone(g, 140, 174, P);
      sparkle(g, 98, 126, 5.5, P.spark);
      sparkle(g, 228, 130, 5, P.spark);
      sparkle(g, 160, 66, 5, P.spark);
      return;
    }
    pineCandle(g, 100, 190, P);
    pineCandle(g, 128, 160, P);
    pineCandle(g, 194, 158, P);
    pineCandle(g, 222, 190, P);
    pineCandle(g, 146, 128, P);
    pineCandle(g, 176, 126, P);
    pineCandle(g, 160, 96, P);
    pineCandle(g, 160, 70, P);
    pineCone(g, 178, 212, P);
    pineCone(g, 138, 208, P);
    pineCone(g, 110, 176, P);
    pineCone(g, 210, 172, P);
    pineCone(g, 142, 138, P);
    pineCone(g, 180, 136, P);
    pineCone(g, 160, 110, P);
    sparkle(g, 76, 120, 8, P.spark);
    sparkle(g, 246, 122, 7, P.spark);
    sparkle(g, 118, 84, 6, P.spark);
    sparkle(g, 206, 80, 6, P.spark);
    sparkle(g, 160, 44, 8, P.spark);
    sparkle(g, 70, 214, 5.5, P.spark);
    sparkle(g, 252, 212, 5.5, P.spark);
  }

  function drawPass(g, cat, stage) {
    var P = cat.palette;
    var c = P.leaf;
    var b = P.bloom;
    if (stage === 7) sa(g, 'circle', { cx: 160, cy: 166, r: 100, fill: '#FFE9F1', opacity: '.75' });
    sa(g, 'path', { d: 'M151 277 C 156 254 148 234 152 212', stroke: P.trunk, 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M152 220 C 142 204 130 190 118 180', stroke: P.trunk, 'stroke-width': 6.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M152 214 C 164 198 178 186 194 174', stroke: P.trunk, 'stroke-width': 6.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M152 210 C 152 192 156 178 158 162', stroke: P.trunk, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });
    var pink = stage === 7;
    var base = pink ? [b[0], b[1], b[2], b[1]] : [c[0], c[1], c[2], c[3]];
    puff(g, 160, 162, 56, base[0]);
    puff(g, 112, 184, 36, base[1]);
    puff(g, 208, 182, 36, base[1]);
    puff(g, 130, 136, 36, base[2]);
    puff(g, 190, 134, 36, base[2]);
    puff(g, 160, 112, 30, base[1]);
    puff(g, 92, 164, 20, base[2]);
    puff(g, 228, 162, 20, base[0]);
    puff(g, 136, 204, 22, base[3]);
    puff(g, 184, 202, 22, base[3]);
    puff(g, 122, 128, 16, pink ? '#FFFFFF' : P.leafLight, pink ? 0.35 : 0.45);
    puff(g, 194, 120, 12, pink ? '#FFFFFF' : P.leafLight, pink ? 0.3 : 0.4);
    if (stage === 5) {
      sparkle(g, 100, 128, 5, P.spark);
      sparkle(g, 226, 132, 4.5, P.spark);
      return;
    }
    if (stage === 6) {
      puff(g, 120, 176, 24, b[0], 0.95);
      puff(g, 202, 174, 24, b[0], 0.95);
      puff(g, 158, 108, 26, b[0], 0.95);
      puff(g, 168, 156, 20, b[1], 0.95);
      var bs6 = [[132, 152, 11], [190, 150, 11], [156, 132, 10], [214, 186, 9], [106, 186, 9], [162, 182, 10]];
      for (var i6 = 0; i6 < bs6.length; i6++) blossom(g, bs6[i6][0], bs6[i6][1], bs6[i6][2], '#FFF5F9', P.bloomStroke);
      puff(g, 146, 176, 4.5, b[1]);
      puff(g, 176, 170, 4.5, b[1]);
      puff(g, 120, 134, 4.5, b[1]);
      puff(g, 204, 132, 4.5, b[1]);
      sparkle(g, 96, 124, 5.5, P.spark);
      sparkle(g, 228, 126, 5, P.spark);
      sparkle(g, 160, 76, 5, P.spark);
      return;
    }
    // stage 7 — full bloom
    puff(g, 124, 190, 22, b[1], 0.85);
    puff(g, 196, 188, 22, b[1], 0.85);
    puff(g, 140, 210, 15, b[1], 0.75);
    puff(g, 182, 208, 15, b[1], 0.75);
    var bs7 = [[112, 172, 12], [142, 150, 12], [166, 118, 12], [196, 146, 12], [214, 178, 11], [160, 178, 12], [92, 158, 9], [230, 158, 9], [130, 198, 10], [192, 196, 10], [160, 92, 9], [176, 164, 9]];
    for (var i7 = 0; i7 < bs7.length; i7++) blossom(g, bs7[i7][0], bs7[i7][1], bs7[i7][2], '#FFF7FA', i7 % 2 ? '#F06292' : P.bloomStroke);
    var petals = [[92, 232, 4, -30], [222, 228, 4, 25], [128, 246, 3.5, -15], [198, 248, 3.5, 20], [70, 214, 3, 15], [250, 212, 3, -25]];
    for (var p7 = 0; p7 < petals.length; p7++) ell(g, petals[p7][0], petals[p7][1], petals[p7][2] * 1.5, petals[p7][2], b[1], petals[p7][3], 0.9);
    sparkle(g, 76, 118, 8, '#FFFFFF', 0.95);
    sparkle(g, 246, 120, 7, '#FFFFFF', 0.95);
    sparkle(g, 120, 76, 6, P.spark);
    sparkle(g, 204, 74, 6, P.spark);
    sparkle(g, 160, 44, 8, P.spark);
    sparkle(g, 68, 210, 5.5, P.spark);
    sparkle(g, 254, 206, 5.5, P.spark);
  }

  function drawLove(g, cat, stage) {
    var P = cat.palette;
    var c = P.leaf;
    var b = P.bloom;
    if (stage === 7) sa(g, 'circle', { cx: 160, cy: 170, r: 98, fill: '#FFE6DC', opacity: '.8' });
    sa(g, 'path', { d: 'M151 277 C 156 258 164 246 160 228', stroke: P.trunk, 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 234 C 144 220 128 206 118 190', stroke: P.trunk, 'stroke-width': 6.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 234 C 176 220 192 206 202 190', stroke: P.trunk, 'stroke-width': 6.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 228 C 162 210 158 196 162 178', stroke: P.trunk, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });
    var pink = stage === 7;
    var base = pink ? [b[0], b[1], b[2], b[1]] : [c[0], c[1], c[2], c[3]];
    puff(g, 160, 182, 50, base[0]);
    puff(g, 124, 196, 32, base[1]);
    puff(g, 198, 194, 32, base[1]);
    puff(g, 132, 148, 36, base[2]);
    puff(g, 190, 146, 36, base[2]);
    puff(g, 146, 120, 22, base[1]);
    puff(g, 176, 118, 22, base[1]);
    puff(g, 86, 186, 18, base[2]);
    puff(g, 234, 184, 18, base[0]);
    puff(g, 140, 214, 20, base[3]);
    puff(g, 180, 212, 20, base[3]);
    puff(g, 124, 140, 15, pink ? '#FFFFFF' : P.leafLight, pink ? 0.32 : 0.45);
    puff(g, 190, 134, 11, pink ? '#FFFFFF' : P.leafLight, pink ? 0.3 : 0.4);
    if (stage === 5) {
      sparkle(g, 98, 148, 5, P.spark);
      sparkle(g, 226, 146, 4.5, P.spark);
      return;
    }
    if (stage === 6) {
      puff(g, 130, 190, 22, b[0], 0.95);
      puff(g, 194, 188, 22, b[0], 0.95);
      puff(g, 160, 112, 24, b[0], 0.95);
      puff(g, 162, 160, 18, b[1], 0.9);
      var bs6 = [[138, 158, 11], [188, 154, 11], [162, 134, 10], [212, 196, 9], [112, 196, 9], [160, 186, 10]];
      for (var i6 = 0; i6 < bs6.length; i6++) blossom(g, bs6[i6][0], bs6[i6][1], bs6[i6][2], '#FFF1EA', P.bloomStroke);
      puff(g, 148, 178, 4.5, b[1]);
      puff(g, 178, 172, 4.5, b[1]);
      puff(g, 122, 140, 4.5, b[1]);
      puff(g, 198, 136, 4.5, b[1]);
      sparkle(g, 100, 140, 5.5, P.spark);
      sparkle(g, 224, 136, 5, P.spark);
      sparkle(g, 160, 78, 5, P.spark);
      return;
    }
    // stage 7 — full peach blossom + peaches + hearts
    puff(g, 136, 210, 16, b[1], 0.8);
    puff(g, 186, 208, 16, b[1], 0.8);
    puff(g, 124, 204, 14, b[1], 0.7);
    puff(g, 200, 202, 14, b[1], 0.7);
    var bs7 = [[122, 178, 12], [150, 152, 12], [172, 116, 11], [196, 152, 12], [210, 188, 11], [156, 184, 12], [92, 168, 9], [228, 168, 9], [134, 206, 10], [190, 202, 10], [160, 94, 9], [178, 168, 9]];
    for (var i7 = 0; i7 < bs7.length; i7++) blossom(g, bs7[i7][0], bs7[i7][1], bs7[i7][2], '#FFF3EC', i7 % 2 ? '#E8503A' : P.bloomStroke);
    fruitShape(g, 116, 228, 12, P.fruit[0], P.fruitHi);
    fruitShape(g, 204, 224, 12, P.fruit[0], P.fruitHi);
    fruitShape(g, 160, 240, 11, P.fruit[1], P.fruitHi);
    heartShape(g, 82, 140, 8, '#FF8E77', 0.9);
    heartShape(g, 240, 132, 7, '#FF8E77', 0.85);
    heartShape(g, 232, 218, 6, '#FF8E77', 0.8);
    var petals = [[96, 244, 4, -30], [228, 242, 4, 25], [70, 206, 3, 15], [252, 204, 3, -25]];
    for (var p7 = 0; p7 < petals.length; p7++) ell(g, petals[p7][0], petals[p7][1], petals[p7][2] * 1.5, petals[p7][2], b[1], petals[p7][3], 0.9);
    sparkle(g, 78, 122, 8, '#FFFFFF', 0.95);
    sparkle(g, 244, 118, 7, '#FFFFFF', 0.95);
    sparkle(g, 122, 76, 6, P.spark);
    sparkle(g, 202, 74, 6, P.spark);
    sparkle(g, 160, 44, 8, P.spark);
    sparkle(g, 64, 216, 5.5, P.spark);
    sparkle(g, 256, 210, 5.5, P.spark);
  }

  function drawOther(g, cat, stage) {
    var P = cat.palette;
    var c = P.leaf;
    if (stage === 7) sa(g, 'circle', { cx: 160, cy: 166, r: 102, fill: '#FFF3C4', opacity: '.6' });
    sa(g, 'path', { d: 'M143 277 C 150 264 150 250 152 236 L 168 236 C 170 250 170 264 177 277 Z', fill: P.trunk });
    sa(g, 'path', { d: 'M154 238 C 146 226 130 216 112 204', stroke: P.trunk, 'stroke-width': 7.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M166 238 C 174 226 190 216 208 204', stroke: P.trunk, 'stroke-width': 7.5, fill: 'none', 'stroke-linecap': 'round' });
    sa(g, 'path', { d: 'M160 238 C 158 220 162 204 160 186', stroke: P.trunk, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' });
    puff(g, 160, 166, 60, c[0]);
    puff(g, 104, 186, 40, c[1]);
    puff(g, 216, 186, 40, c[1]);
    puff(g, 126, 140, 42, c[2]);
    puff(g, 194, 140, 42, c[2]);
    puff(g, 160, 112, 40, c[1]);
    puff(g, 84, 170, 24, c[2]);
    puff(g, 236, 170, 24, c[0]);
    puff(g, 136, 208, 26, c[3]);
    puff(g, 184, 208, 26, c[3]);
    puff(g, 160, 84, 26, c[2]);
    puff(g, 122, 132, 18, P.leafLight, 0.5);
    puff(g, 196, 126, 13, P.leafLight, 0.45);
    puff(g, 100, 180, 10, P.leafLight, 0.4);
    if (stage === 5) {
      sparkle(g, 84, 128, 5, P.spark);
      sparkle(g, 236, 130, 4.5, P.spark);
      return;
    }
    if (stage === 6) {
      var bs6 = [[124, 162, 11], [196, 158, 11], [160, 100, 10], [146, 190, 9], [180, 190, 9]];
      for (var i6 = 0; i6 < bs6.length; i6++) blossom(g, bs6[i6][0], bs6[i6][1], bs6[i6][2], P.bloom[0], P.bloomCore);
      var buds6 = [[110, 146], [210, 144], [152, 128], [172, 126], [134, 184], [194, 180]];
      for (var j6 = 0; j6 < buds6.length; j6++) {
        sa(g, 'ellipse', { cx: buds6[j6][0], cy: buds6[j6][1], rx: 5, ry: 7, fill: P.bloom[1], stroke: P.bloomStroke, 'stroke-width': 1.6 });
      }
      sparkle(g, 80, 124, 5.5, P.spark);
      sparkle(g, 240, 124, 5, P.spark);
      sparkle(g, 160, 50, 5, P.spark);
      return;
    }
    // stage 7 — wish-stars hanging in the zelkova crown
    var stars = [[112, 196, 11], [132, 146, 12], [186, 132, 12], [160, 112, 13], [208, 186, 11], [160, 172, 11], [140, 178, 9], [192, 166, 9], [120, 164, 9], [204, 150, 9], [84, 168, 8], [236, 168, 8], [160, 84, 9], [130, 210, 8], [190, 208, 8]];
    for (var f = 0; f < stars.length; f++) {
      sparkle(g, stars[f][0], stars[f][1], stars[f][2], P.spark);
      sparkle(g, stars[f][0], stars[f][1], +(stars[f][2] * 0.45).toFixed(1), '#FFF8DA');
    }
    var bs7 = [[146, 140, 8], [176, 150, 8], [196, 196, 8], [122, 186, 8]];
    for (var b7 = 0; b7 < bs7.length; b7++) blossom(g, bs7[b7][0], bs7[b7][1], bs7[b7][2], P.bloom[0], P.bloomCore);
    sparkle(g, 70, 122, 8, P.spark);
    sparkle(g, 250, 122, 7, P.spark);
    sparkle(g, 116, 62, 6.5, P.spark);
    sparkle(g, 204, 60, 6.5, P.spark);
    sparkle(g, 58, 210, 5.5, P.spark);
    sparkle(g, 262, 208, 5.5, P.spark);
    sparkle(g, 160, 38, 8, P.spark);
  }

  function drawTree(g, cat, stage) {
    if (stage === 1 || stage === 2) { drawSprout(g, cat, stage); return; }
    if (stage === 3) { drawSapling(g, cat); return; }
    if (stage === 4) { drawYoungTree(g, cat); return; }
    if (cat.key === 'wealth') drawWealth(g, cat, stage);
    else if (cat.key === 'health') drawHealth(g, cat, stage);
    else if (cat.key === 'pass') drawPass(g, cat, stage);
    else if (cat.key === 'love') drawLove(g, cat, stage);
    else drawOther(g, cat, stage);
  }

  function buildTreeSvg(category, stage, opts) {
    var cat = CATEGORIES[category] || CATEGORIES.other;
    var st = Math.max(1, Math.min(MAX_STAGE, Math.floor(stage) || 1));
    var P = cat.palette;
    var svg = s('svg', {
      xmlns: SVG_NS,
      viewBox: '0 0 320 300',
      class: 'tree-svg',
      role: 'img',
      'aria-label': cat.name + ' 나무 ' + st + '단계 ' + cat.stageNames[st - 1],
      focusable: 'false'
    });
    // sky glow
    sa(svg, 'circle', { cx: 262, cy: 56, r: 46, fill: P.sun, opacity: '.45' });
    sa(svg, 'circle', { cx: 262, cy: 56, r: 30, fill: P.sun, opacity: '.5' });
    // little island hill (soft ellipse, no hard edges)
    sa(svg, 'ellipse', { cx: 160, cy: 280, rx: 148, ry: 21, fill: P.ground[0] });
    sa(svg, 'path', { d: 'M 26 284 C 74 264 112 258 160 258 C 208 258 246 264 294 284', stroke: P.ground[1], 'stroke-width': 3, fill: 'none', opacity: '.75', 'stroke-linecap': 'round' });
    grassTuft(svg, 58, 270, P);
    grassTuft(svg, 244, 268, P);
    // soft ground shadow
    sa(svg, 'ellipse', { cx: 160, cy: 277, rx: 58, ry: 7.5, fill: '#1D1D1F', opacity: '.08' });
    // swaying tree group
    var g = sa(svg, 'g', { class: 'sway' });
    drawTree(g, cat, st);
    return svg;
  }

  /* ------------------------------------------------------------------ *
   *  Canvas card rendering (1080×1920, 9:16 PNG)
   * ------------------------------------------------------------------ */

  function rr(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function cardFont(weight, size) {
    return weight + ' ' + size + 'px ' + CARD_FONT;
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text == null ? '' : text).split(/\s+/).filter(Boolean);
    var lines = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var cand = cur ? cur + ' ' + w : w;
      if (ctx.measureText(cand).width <= maxWidth) { cur = cand; continue; }
      if (cur) { lines.push(cur); cur = ''; }
      if (ctx.measureText(w).width <= maxWidth) { cur = w; continue; }
      var part = '';
      var chars = Array.from(w);
      for (var c = 0; c < chars.length; c++) {
        if (part && ctx.measureText(part + chars[c]).width > maxWidth) { lines.push(part); part = chars[c]; }
        else part += chars[c];
      }
      cur = part;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  var fontsPromise = null;
  function ensureFonts() {
    if (!fontsPromise) {
      try {
        if (document.fonts && typeof document.fonts.load === 'function') {
          var weights = [400, 600, 700, 800];
          var jobs = weights.map(function (w) { return document.fonts.load(w + ' 40px "WishTree Sans"', '소원나무 2027'); });
          fontsPromise = Promise.all(jobs).then(function () { return document.fonts.ready; }).catch(function () { return null; });
        } else {
          fontsPromise = Promise.resolve(null);
        }
      } catch (e) {
        fontsPromise = Promise.resolve(null);
      }
    }
    return fontsPromise;
  }

  function svgToImage(svgEl, w, h) {
    return new Promise(function (resolve, reject) {
      var clone = svgEl.cloneNode(true);
      clone.setAttribute('xmlns', SVG_NS);
      clone.setAttribute('width', String(w));
      clone.setAttribute('height', String(h));
      var xml = new XMLSerializer().serializeToString(clone);
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('svg image load failed')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    });
  }

  function paintCardBg(ctx, cat) {
    var bg = ctx.createLinearGradient(0, 0, 0, CARD_H);
    bg.addColorStop(0, cat.sky[0]);
    bg.addColorStop(1, cat.sky[1]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
    ctx.save();
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = cat.palette.sun;
    ctx.beginPath(); ctx.arc(905, 150, 250, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(86, 830, 220, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1010, 1500, 170, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(60, 1700, 150, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawLeafIcon(ctx, cx, cy, size) {
    ctx.save();
    ctx.translate(cx, cy);
    var k = size / 32;
    ctx.scale(k, k);
    rr(ctx, -16, -16, 32, 32, 9.5);
    ctx.fillStyle = '#2F9A5C';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(0, 9.5);
    ctx.bezierCurveTo(0, 1.5, 4, -3.8, 10.5, -5);
    ctx.bezierCurveTo(9.5, 3.4, 5.4, 8.2, 0, 9.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#C9F2D5';
    ctx.beginPath();
    ctx.moveTo(0, 9.5);
    ctx.bezierCurveTo(0, 2.4, -4.4, -2, -10, -3);
    ctx.bezierCurveTo(-9, 4.4, -5.2, 8.2, 0, 9.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCardBrand(ctx) {
    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.font = cardFont(700, 42);
    var tw = ctx.measureText('2027 소원나무').width;
    var total = 54 + 16 + tw;
    var left = (CARD_W - total) / 2;
    drawLeafIcon(ctx, left + 27, 112, 54);
    ctx.fillStyle = '#1D1D1F';
    ctx.textAlign = 'left';
    ctx.fillText('2027 소원나무', left + 70, 114);
    ctx.restore();
  }

  function drawPill(ctx, text, cy, bg, fg, size) {
    ctx.save();
    ctx.font = cardFont(700, size || 40);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var tw = ctx.measureText(text).width;
    var w = tw + 76;
    var h = 68;
    rr(ctx, (CARD_W - w) / 2, cy - h / 2, w, h, h / 2);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = fg || '#FFFFFF';
    ctx.fillText(text, CARD_W / 2, cy + 1);
    ctx.restore();
  }

  async function drawTreeCard(canvas, opts, isStale) {
    var cat = CATEGORIES[opts.category] || CATEGORIES.other;
    var stage = opts.stage;
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    var ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas 2d unavailable');
    await ensureFonts();
    if (isStale && isStale()) return;
    paintCardBg(ctx, cat);
    drawCardBrand(ctx);
    drawPill(ctx, stage + '단계 · ' + cat.stageNames[stage - 1], 212, cat.accentStrong);

    var img = null;
    try { img = await svgToImage(buildTreeSvg(opts.category, stage), 760, 713); } catch (e) { img = null; }
    if (isStale && isStale()) return;
    if (img) ctx.drawImage(img, 160, 236, 760, 713);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // category title
    ctx.font = cardFont(800, 64);
    ctx.fillStyle = '#1D1D1F';
    ctx.fillText(cat.cardTitle, 540, 1046);

    // motto
    ctx.font = cardFont(600, 42);
    ctx.fillStyle = '#55555C';
    var mLines = wrapText(ctx, cat.motto, 960);
    var my = 1118;
    for (var m = 0; m < mLines.length; m++) {
      ctx.fillText(mLines[m], 540, my);
      my += 56;
    }

    // message panel
    var px = 84, py = 1196, pw = 912, ph = 388, pr = 56;
    ctx.fillStyle = 'rgba(255,255,255,0.80)';
    rr(ctx, px, py, pw, ph, pr);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.stroke();

    var includeWish = opts.includeWish === true && !!opts.wish;
    if (includeWish) {
      ctx.font = cardFont(700, 34);
      ctx.fillStyle = cat.accentStrong;
      ctx.fillText('2027 내 소원', 540, py + 58);
      ctx.font = cardFont(800, 56);
      ctx.fillStyle = '#1D1D1F';
      var wLines = wrapText(ctx, opts.wish, 780).slice(0, 4);
      var wLineH = 74;
      var wBlockH = wLines.length * wLineH;
      var wAreaTop = py + 94, wAreaH = 218;
      var wy = wAreaTop + (wAreaH - wBlockH) / 2 + wLineH / 2;
      for (var i = 0; i < wLines.length; i++) {
        ctx.fillText(wLines[i], 540, wy);
        wy += wLineH;
      }
      ctx.strokeStyle = 'rgba(29,29,31,0.09)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(260, py + 334);
      ctx.lineTo(820, py + 334);
      ctx.stroke();
      ctx.font = cardFont(600, 32);
      ctx.fillStyle = '#5F5F66';
      ctx.fillText(opts.cheerLine, 540, py + 361);
    } else {
      ctx.font = cardFont(700, 34);
      ctx.fillStyle = cat.accentStrong;
      ctx.fillText('2027 소원나무', 540, py + 62);
      ctx.font = cardFont(800, 54);
      ctx.fillStyle = '#1D1D1F';
      var cLines = wrapText(ctx, opts.cheerLine, 780).slice(0, 3);
      var cLineH = 76;
      var cBlockH = cLines.length * cLineH;
      var cAreaTop = py + 102, cAreaH = 250;
      var cy = cAreaTop + (cAreaH - cBlockH) / 2 + cLineH / 2;
      for (var j = 0; j < cLines.length; j++) {
        ctx.fillText(cLines[j], 540, cy);
        cy += cLineH;
      }
    }

    // 7-step progress dots
    for (var d = 0; d < MAX_STAGE; d++) {
      var dx = 540 + (d - 3) * 46;
      ctx.beginPath();
      ctx.arc(dx, 1638, 13, 0, Math.PI * 2);
      ctx.fillStyle = d < stage ? cat.accentStrong : 'rgba(29,29,31,0.13)';
      ctx.fill();
    }

    // footer call to action
    var ctaText = '나도 2027 소원 씨앗 심기';
    ctx.font = cardFont(800, 44);
    var ctw = ctx.measureText(ctaText).width + 110;
    rr(ctx, (CARD_W - ctw) / 2, 1684, ctw, 90, 45);
    ctx.fillStyle = cat.accentStrong;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(ctaText, 540, 1731);

    ctx.font = cardFont(600, 34);
    ctx.fillStyle = '#5F5F66';
    ctx.fillText(SITE_HOST, 540, 1822);
    ctx.font = cardFont(500, 26);
    ctx.fillStyle = '#8A8A90';
    ctx.fillText('서버 저장 없음 · 내 기기에서 만든 카드', 540, 1870);
    ctx.restore();
  }

  async function drawCheerCard(canvas, opts, isStale) {
    var cat = CATEGORIES[opts.category] || CATEGORIES.other;
    var cheer = opts.cheer;
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    var ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas 2d unavailable');
    await ensureFonts();
    if (isStale && isStale()) return;
    paintCardBg(ctx, cat);
    drawCardBrand(ctx);
    drawPill(ctx, cat.cardTitle + ' 응원 카드', 212, cat.accentStrong);

    var img = null;
    try { img = await svgToImage(buildTreeSvg(opts.category, 7), 760, 713); } catch (e) { img = null; }
    if (isStale && isStale()) return;
    if (img) ctx.drawImage(img, 160, 236, 760, 713);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    var px = 84, py = 1016, pw = 912, ph = 464, pr = 56;
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    rr(ctx, px, py, pw, ph, pr);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.stroke();

    ctx.font = cardFont(700, 36);
    ctx.fillStyle = cat.accentStrong;
    ctx.fillText('친구에게 보내는 응원 한마디', 540, py + 64);

    ctx.font = cardFont(800, 70);
    ctx.fillStyle = '#1D1D1F';
    var lines = wrapText(ctx, cheer.main, 800).slice(0, 3);
    var lineH = 94;
    var blockH = lines.length * lineH;
    var areaTop = py + 100, areaH = 238;
    var sy = areaTop + (areaH - blockH) / 2 + lineH / 2;
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 540, sy);
      sy += lineH;
    }

    ctx.font = cardFont(700, 40);
    ctx.fillStyle = cat.accentStrong;
    ctx.fillText(cheer.sub, 540, py + 410);

    ctx.font = cardFont(600, 38);
    ctx.fillStyle = '#55555C';
    ctx.fillText('물 한 방울 보태고, 마음을 담았어요', 540, 1548);

    var ctaText = '2027 내 소원 씨앗 심기';
    ctx.font = cardFont(800, 46);
    var ctw = ctx.measureText(ctaText).width + 120;
    rr(ctx, (CARD_W - ctw) / 2, 1620, ctw, 94, 47);
    ctx.fillStyle = cat.accentStrong;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(ctaText, 540, 1669);

    ctx.font = cardFont(600, 34);
    ctx.fillStyle = '#5F5F66';
    ctx.fillText(SITE_HOST, 540, 1782);
    ctx.font = cardFont(500, 26);
    ctx.fillStyle = '#8A8A90';
    ctx.fillText('서버 저장 없음 · 응원은 카드로 전해요', 540, 1862);
    ctx.restore();
  }

  function downloadCanvas(canvas, filename, okMessage) {
    if (!canvas || typeof canvas.toBlob !== 'function') {
      showToast('이 브라우저에서는 저장이 어려워요. 화면을 캡처해 주세요.');
      return;
    }
    canvas.toBlob(function (blob) {
      if (!blob) {
        showToast('카드를 만들지 못했어요. 다시 한번 눌러 주세요.');
        return;
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      showToast(okMessage);
    }, 'image/png');
  }

  /* ------------------------------------------------------------------ *
   *  State (localStorage only)
   * ------------------------------------------------------------------ */

  var state = null;
  var selectedCat = 'wealth';

  function todayKey() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      var cat = typeof parsed.category === 'string' && CATEGORIES[parsed.category] ? parsed.category : null;
      var wish = typeof parsed.wish === 'string' ? parsed.wish : null;
      if (!cat || !wish) return null;
      var dates = [];
      if (Array.isArray(parsed.waterDates)) {
        for (var i = 0; i < parsed.waterDates.length; i++) {
          if (typeof parsed.waterDates[i] === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.waterDates[i])) dates.push(parsed.waterDates[i]);
        }
      }
      dates = Array.from(new Set(dates)).sort();
      return { v: 1, category: cat, wish: wish, waterDates: dates, cardWish: parsed.cardWish === true };
    } catch (e) {
      return null;
    }
  }

  function saveState() {
    if (!state) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* storage may be unavailable (private mode) — session state still works */
    }
  }

  function stageOf(st) {
    if (!st) return 1;
    return Math.min(MAX_STAGE, 1 + st.waterDates.length);
  }

  /* ------------------------------------------------------------------ *
   *  Validation
   * ------------------------------------------------------------------ */

  function validateWish(raw) {
    var value = String(raw == null ? '' : raw).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    if (!value) return { ok: false, message: '소원을 한 줄 적어 주세요.' };
    var len = Array.from(value).length;
    if (len > WISH_MAX) return { ok: false, message: '소원은 ' + WISH_MAX + '자까지 적을 수 있어요. 지금 ' + len + '자예요.' };
    if (URL_RE.test(value)) return { ok: false, message: '링크는 적을 수 없어요. 소원만 짧게 적어 주세요.' };
    if (PHONE_RE.test(value)) return { ok: false, message: '전화번호·계좌번호 같은 숫자는 적지 마세요.' };
    var compact = value.toLowerCase().replace(/[\s.,!?~^*_\-]+/g, '');
    for (var i = 0; i < BAD_WORDS.length; i++) {
      if (compact.indexOf(BAD_WORDS[i]) !== -1) return { ok: false, message: '고운 말로 소원을 적어 주세요.' };
    }
    return { ok: true, value: value };
  }

  /* ------------------------------------------------------------------ *
   *  Shared UI bits
   * ------------------------------------------------------------------ */

  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2800);
  }

  function cleanPath() {
    return window.location.pathname || './';
  }

  function buildShareUrl(catKey) {
    var u = new URL(window.location.href);
    u.search = '';
    u.hash = '';
    u.searchParams.set('c', catKey);
    u.searchParams.set('m', 'cheer');
    return u.toString();
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  function leafMark(size) {
    var svg = s('svg', { class: 'leaf-mark', width: size, height: size, viewBox: '0 0 32 32', 'aria-hidden': 'true', focusable: 'false' });
    sa(svg, 'rect', { x: 0, y: 0, width: 32, height: 32, rx: 9.5, fill: '#2F9A5C' });
    sa(svg, 'path', { d: 'M16 25.5 C 16 17.5 20 12.2 26.5 11 C 25.5 19.4 21.4 24.2 16 25.5 Z', fill: '#FFFFFF' });
    sa(svg, 'path', { d: 'M16 25.5 C 16 18.4 11.6 14 6 13 C 7 20.4 10.8 24.2 16 25.5 Z', fill: '#C9F2D5' });
    return svg;
  }

  function lockIcon(size) {
    var svg = s('svg', { class: 'icon', width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' });
    sa(svg, 'rect', { x: 5, y: 10.5, width: 14, height: 10, rx: 3, fill: 'currentColor' });
    sa(svg, 'path', { d: 'M8 10.5 V 8 a 4 4 0 0 1 8 0 V 10.5', stroke: 'currentColor', 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round' });
    sa(svg, 'circle', { cx: 12, cy: 15.4, r: 1.6, fill: '#FFFFFF' });
    return svg;
  }

  function dropIcon(size) {
    var svg = s('svg', { class: 'icon', width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' });
    sa(svg, 'path', { d: 'M12 2.6 C 8.4 7.6 5.2 10.9 5.2 14.8 A 6.8 6.8 0 0 0 18.8 14.8 C 18.8 10.9 15.6 7.6 12 2.6 Z', fill: 'currentColor' });
    sa(svg, 'path', { d: 'M9.2 15.2 A 3 3 0 0 0 11.6 18', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 1.7, fill: 'none', 'stroke-linecap': 'round' });
    return svg;
  }

  function linkIcon(size) {
    var svg = s('svg', { class: 'icon', width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' });
    sa(svg, 'path', { d: 'M10.2 13.8 a 4.4 4.4 0 0 0 6.2 0 l 2.4 -2.4 a 4.4 4.4 0 0 0 -6.2 -6.2 l -1.1 1.1', stroke: 'currentColor', 'stroke-width': 2.1, fill: 'none', 'stroke-linecap': 'round' });
    sa(svg, 'path', { d: 'M13.8 10.2 a 4.4 4.4 0 0 0 -6.2 0 l -2.4 2.4 a 4.4 4.4 0 0 0 6.2 6.2 l 1.1 -1.1', stroke: 'currentColor', 'stroke-width': 2.1, fill: 'none', 'stroke-linecap': 'round' });
    return svg;
  }

  function topbar(opts) {
    opts = opts || {};
    var bar = h('header', { class: 'topbar' });
    var kids = [leafMark(26), h('span', { class: 'brand-name', text: '2027 소원나무' })];
    var brand;
    if (opts.linkHome) {
      brand = h('a', { class: 'brand', href: cleanPath(), 'aria-label': '2027 소원나무 처음으로' });
      appendChildren(brand, kids);
    } else {
      brand = h('div', { class: 'brand' });
      appendChildren(brand, kids);
    }
    bar.appendChild(brand);
    if (!opts.noChip) bar.appendChild(h('span', { class: 'chip-quiet', text: '내 기기에만 저장' }));
    return bar;
  }

  function privacyNote() {
    return h('p', { class: 'privacy-note' },
      lockIcon(14),
      h('span', { text: '서버 저장 없음 · 내 브라우저에만 보관돼요. 이름·연락처·계좌 등 개인정보는 적지 마세요.' })
    );
  }

  function appendWaterFx(sky) {
    var fx = h('div', { class: 'water-fx', 'aria-hidden': 'true' });
    var spots = ['30%', '43%', '56%', '67%'];
    for (var i = 0; i < spots.length; i++) {
      var d = h('span', { class: 'drop' });
      d.style.setProperty('--x', spots[i]);
      d.style.setProperty('--d', (i * 0.09) + 's');
      fx.appendChild(d);
    }
    fx.appendChild(h('span', { class: 'ripple' }));
    sky.appendChild(fx);
    setTimeout(function () { if (fx.parentNode) fx.parentNode.removeChild(fx); }, 1700);
  }

  /* ------------------------------------------------------------------ *
   *  Home view — plant a seed
   * ------------------------------------------------------------------ */

  function hideWishError() {
    var err = document.getElementById('wish-error');
    var input = document.getElementById('wish-input');
    if (err) { err.hidden = true; err.textContent = ''; }
    if (input) input.removeAttribute('aria-invalid');
  }

  function showWishError(message) {
    var err = document.getElementById('wish-error');
    var input = document.getElementById('wish-input');
    if (err) { err.textContent = message; err.hidden = false; }
    if (input) input.setAttribute('aria-invalid', 'true');
  }

  function selectCategory(key) {
    if (!CATEGORIES[key]) return;
    selectedCat = key;
    document.documentElement.setAttribute('data-cat', key);
    var btns = app.querySelectorAll('.cat-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-checked', btns[i].getAttribute('data-cat') === key ? 'true' : 'false');
    }
    var hint = document.getElementById('cat-hint');
    if (hint) hint.textContent = CATEGORIES[key].treeName + ' · ' + CATEGORIES[key].motto;
    hideWishError();
  }

  function tryPlant() {
    var input = document.getElementById('wish-input');
    if (!input) return;
    var res = validateWish(input.value);
    if (!res.ok) {
      showWishError(res.message);
      input.focus();
      return;
    }
    state = { v: 1, category: selectedCat, wish: res.value, waterDates: [], cardWish: false, createdAt: todayKey() };
    saveState();
    renderTreeView({ justPlanted: true });
  }

  function renderHomeView() {
    document.title = '2027 소원나무 — 2027년 소원을 씨앗에 적어 심어 보세요';
    document.documentElement.setAttribute('data-cat', selectedCat);
    clear(app);
    app.dataset.view = 'home';
    app.setAttribute('data-view', 'home');
    app.appendChild(topbar());

    var view = h('main', { class: 'view view-home' });

    view.appendChild(h('section', { class: 'hero' },
      h('p', { class: 'eyebrow', text: '2027년 새해 · 10초면 돼요' }),
      h('h1', {}, '2027년 소원,', h('br'), '씨앗에 적어 심어 보세요'),
      h('p', { class: 'lead', text: '매일 물 한 번, 10초. 일주일이면 열매가 열려요.' })
    ));

    var counter = h('span', { id: 'wish-count', class: 'counter', text: '0/' + WISH_MAX });
    var input = h('textarea', {
      id: 'wish-input',
      class: 'wish-input',
      name: 'wish',
      rows: '2',
      maxlength: String(WISH_MAX),
      placeholder: '예: 2027년에는 꼭 이직 성공하기',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      enterkeyhint: 'done',
      'aria-describedby': 'wish-privacy wish-error'
    });

    var errEl = h('p', { id: 'wish-error', class: 'field-error', role: 'alert', hidden: true });
    var hintEl = h('p', { id: 'cat-hint', class: 'cat-hint', text: CATEGORIES[selectedCat].treeName + ' · ' + CATEGORIES[selectedCat].motto });

    input.addEventListener('input', function () {
      var raw = input.value.replace(/[\r\n]+/g, ' ');
      if (raw !== input.value) input.value = raw;
      var len = Array.from(raw).length;
      counter.textContent = len + '/' + WISH_MAX;
      counter.classList.toggle('full', len >= WISH_MAX);
      hideWishError();
    });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) {
        ev.preventDefault();
        tryPlant();
      }
    });

    var catGrid = h('div', { class: 'cat-grid', role: 'radiogroup', 'aria-label': '카테고리 선택' });
    for (var i = 0; i < CATEGORY_ORDER.length; i++) {
      (function (key) {
        var cat = CATEGORIES[key];
        var btn = h('button', {
          type: 'button',
          class: 'cat-btn',
          role: 'radio',
          'aria-checked': key === selectedCat ? 'true' : 'false',
          'data-cat': key,
          'data-testid': 'cat-' + key
        },
          h('span', { class: 'cat-mini-wrap' }, buildTreeSvg(key, 7)),
          h('span', { class: 'cat-name', text: cat.name }),
          h('span', { class: 'cat-check', 'aria-hidden': 'true' }, '✓')
        );
        btn.addEventListener('click', function () { selectCategory(key); });
        catGrid.appendChild(btn);
      })(CATEGORY_ORDER[i]);
    }

    var form = h('form', { class: 'plant-card', id: 'plant-form', novalidate: 'novalidate' },
      h('div', { class: 'field-head' },
        h('label', { for: 'wish-input', text: '내 소원' }),
        counter
      ),
      input,
      h('div', { id: 'wish-privacy' }, privacyNote()),
      errEl,
      h('fieldset', { class: 'cat-field' },
        h('legend', { text: '어떤 나무로 키울까요?' }),
        catGrid
      ),
      hintEl,
      h('button', { type: 'submit', id: 'plant-btn', class: 'btn btn-primary', text: '소원 씨앗 심기' })
    );

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      tryPlant();
    });

    view.appendChild(form);

    view.appendChild(h('footer', { class: 'footnote' },
      h('p', { class: 'footnote-line', text: '심은 소원은 이 브라우저에만 저장돼요. 다른 기기나 브라우저를 바꾸면 사라져요.' }),
      h('p', { class: 'footnote-line', text: '로그인 없음 · 광고 없음 · 결제 없음' })
    ));

    app.appendChild(view);
  }

  /* ------------------------------------------------------------------ *
   *  My tree view
   * ------------------------------------------------------------------ */

  var cardSeq = 0;

  function onDownloadTreeCard() {
    var canvas = document.getElementById('card-preview');
    if (!canvas || canvas.dataset.ready !== 'true') {
      showToast('카드를 만드는 중이에요. 잠시만 기다려 주세요.');
      return;
    }
    var stage = stageOf(state);
    downloadCanvas(canvas, 'wish-tree-2027-' + state.category + '-stage' + stage + '.png', '공유 카드를 저장했어요. 카톡으로 보내 보세요.');
  }

  async function refreshTreeCard() {
    var canvas = document.getElementById('card-preview');
    if (!canvas || !state) return;
    var seq = ++cardSeq;
    canvas.dataset.ready = 'pending';
    var btn = document.getElementById('download-card');
    if (btn) btn.disabled = true;
    var stage = stageOf(state);
    var opts = {
      category: state.category,
      stage: stage,
      wish: state.wish,
      includeWish: state.cardWish === true,
      cheerLine: STAGE_LINES[stage - 1]
    };
    try {
      await drawTreeCard(canvas, opts, function () { return seq !== cardSeq; });
      if (seq !== cardSeq) return;
      canvas.dataset.ready = 'true';
      var dl = document.getElementById('download-card');
      if (dl) dl.disabled = false;
    } catch (e) {
      if (seq === cardSeq) {
        canvas.dataset.ready = 'error';
        if (btn) btn.disabled = false;
      }
    }
  }

  function onWaterClick() {
    if (!state) return;
    var today = todayKey();
    if (state.waterDates.indexOf(today) !== -1) {
      showToast('오늘은 이미 물을 줬어요. 내일 또 만나요.');
      return;
    }
    var before = stageOf(state);
    if (before >= MAX_STAGE) {
      showToast('이미 7단계, 다 자랐어요.');
      return;
    }
    state.waterDates = Array.from(new Set(state.waterDates.concat(today))).sort();
    saveState();
    var after = stageOf(state);
    renderTreeView({ animateStage: true });
    showToast('물 한 그릇 완료! ' + after + '단계 · ' + CATEGORIES[state.category].stageNames[after - 1]);
  }

  function openResetModal() {
    clear(modalRoot);
    function onKey(ev) {
      if (ev.key === 'Escape') close();
    }
    function close() {
      clear(modalRoot);
      document.removeEventListener('keydown', onKey);
    }
    var cancelBtn = h('button', { type: 'button', id: 'reset-cancel', class: 'btn btn-secondary', text: '그대로 둘게요' });
    var confirmBtn = h('button', { type: 'button', id: 'reset-confirm', class: 'btn btn-danger', text: '새로 심기' });
    cancelBtn.addEventListener('click', close);
    confirmBtn.addEventListener('click', function () {
      state = null;
      cardSeq++;
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
      close();
      selectedCat = 'wealth';
      renderHomeView();
      showToast('새 씨앗을 심을 준비가 됐어요.');
    });
    var modal = h('div', { class: 'modal-backdrop', id: 'reset-modal' },
      h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'reset-title' },
        h('h2', { id: 'reset-title', text: '다른 소원을 심을까요?' }),
        h('p', { text: '지금 나무와 물 준 기록이 이 기기에서 지워져요. 되돌릴 수 없어요.' }),
        cancelBtn,
        confirmBtn
      )
    );
    modal.addEventListener('click', function (ev) { if (ev.target === modal) close(); });
    modalRoot.appendChild(modal);
    document.addEventListener('keydown', onKey);
    cancelBtn.focus();
  }

  function renderTreeView(opts) {
    opts = opts || {};
    if (!state) { renderHomeView(); return; }
    var cat = CATEGORIES[state.category];
    var stage = stageOf(state);
    var today = todayKey();
    var wateredToday = state.waterDates.indexOf(today) !== -1;

    document.documentElement.setAttribute('data-cat', state.category);
    document.title = '내 ' + cat.cardTitle + ' · 2027 소원나무';
    clear(app);
    app.dataset.view = 'tree';
    app.setAttribute('data-view', 'tree');
    app.setAttribute('data-cat', state.category);
    app.setAttribute('data-stage', String(stage));
    app.appendChild(topbar());

    var view = h('main', {
      class: 'view view-tree',
      'data-view': 'tree',
      'data-stage': String(stage),
      'data-watered-today': wateredToday ? 'true' : 'false'
    });

    // hero
    var sky = h('div', { class: 'tree-sky' });
    var svg = buildTreeSvg(state.category, stage);
    if (opts.justPlanted || opts.animateStage) svg.classList.add('anim-pop');
    sky.appendChild(svg);
    if (opts.animateStage) appendWaterFx(sky);

    var dots = h('div', { class: 'dots', 'aria-label': MAX_STAGE + '단계 중 ' + stage + '단계' });
    for (var di = 1; di <= MAX_STAGE; di++) dots.appendChild(h('span', { class: di <= stage ? 'dot on' : 'dot' }));

    var badge = h('span', { class: 'stage-badge', id: 'stage-badge', text: stage + '단계 · ' + cat.stageNames[stage - 1] });

    view.appendChild(h('section', { class: 'tree-hero', 'aria-label': '내 소원나무 그림' },
      sky,
      h('div', { class: 'stage-row' }, badge, dots)
    ));

    // wish card
    view.appendChild(h('section', { class: 'wish-card' },
      h('div', { class: 'wish-meta' },
        h('span', { class: 'tag', text: cat.name }),
        h('span', { class: 'tree-kind', text: cat.treeName })
      ),
      h('p', { class: 'wish-text', id: 'wish-text', text: state.wish }),
      h('p', { class: 'motto', text: '“' + cat.motto + '”' })
    ));

    // stage cheer line
    view.appendChild(h('p', { class: 'cheer-line', id: 'cheer-line', text: STAGE_LINES[stage - 1] }));

    // water button
    var waterDisabled, waterLabel;
    if (stage >= MAX_STAGE) { waterDisabled = true; waterLabel = '7단계 · 다 자랐어요'; }
    else if (wateredToday) { waterDisabled = true; waterLabel = '오늘 물은 줬어요'; }
    else { waterDisabled = false; waterLabel = '물 한 그릇 주기'; }

    var waterBtn = h('button', { type: 'button', id: 'water-btn', class: 'btn btn-primary btn-water', disabled: waterDisabled },
      dropIcon(22),
      h('span', { text: waterLabel })
    );
    if (!waterDisabled) waterBtn.addEventListener('click', onWaterClick);
    view.appendChild(waterBtn);

    var noteText;
    if (stage >= MAX_STAGE) noteText = '7단계까지 다 자랐어요. 물을 거른 날이 있어도 나무는 시들지 않아요.';
    else if (wateredToday) noteText = '오늘 물은 충분해요. 내일 또 한 그릇 주면 돼요. 안 준 날도 나무는 시들지 않아요.';
    else noteText = '하루 한 번이면 충분해요. 안 준 날도 나무는 시들지 않아요.';
    view.appendChild(h('p', { class: 'water-note', id: 'water-note', text: noteText }));

    // share card
    var fruitCard = stage >= MAX_STAGE;
    var toggle = h('input', {
      type: 'checkbox',
      id: 'wish-toggle',
      class: 'switch-input',
      role: 'switch',
      'aria-label': '카드에 내 소원 적기'
    });
    toggle.checked = state.cardWish === true;
    var switchHelp = h('p', {
      class: 'switch-help',
      id: 'switch-help',
      text: toggle.checked ? '내 소원 문구가 카드에 함께 들어가요.' : '지금은 카테고리와 한 줄 문구만 보여요.'
    });
    toggle.addEventListener('change', function () {
      if (!state) return;
      state.cardWish = toggle.checked === true;
      saveState();
      switchHelp.textContent = toggle.checked ? '내 소원 문구가 카드에 함께 들어가요.' : '지금은 카테고리와 한 줄 문구만 보여요.';
      refreshTreeCard();
    });

    var preview = h('canvas', {
      id: 'card-preview',
      class: 'card-preview',
      width: String(CARD_W),
      height: String(CARD_H),
      'aria-label': '공유 카드 미리보기'
    });
    var dlBtn = h('button', { type: 'button', id: 'download-card', class: 'btn btn-dark btn-sm', disabled: true, text: '공유 카드 저장 (PNG)' });
    dlBtn.addEventListener('click', onDownloadTreeCard);

    var copyBtn = h('button', { type: 'button', id: 'copy-link', class: 'btn btn-secondary btn-copy' },
      linkIcon(20),
      h('span', { text: '공유 링크 복사' })
    );
    copyBtn.addEventListener('click', function () {
      var url = buildShareUrl(state.category);
      copyText(url).then(function (ok) {
        showToast(ok ? '친구 초대 링크를 복사했어요. 카톡에 붙여 보내 보세요.' : '복사에 실패했어요. 주소창의 링크를 복사해 주세요.');
      });
    });

    var previewLink = h('a', { class: 'inline-link', id: 'preview-link', href: buildShareUrl(state.category), text: '친구가 보는 화면 미리 보기' });

    var shareSection = h('section', { class: fruitCard ? 'share-card is-fruit' : 'share-card', id: 'share-card' },
      h('div', { class: 'share-head' },
        h('h2', { text: fruitCard ? '열매 카드가 완성됐어요' : '공유 카드' }),
        h('span', { class: 'pill', text: fruitCard ? (stage + '단계 · ' + cat.stageNames[stage - 1]) : '9:16 PNG' })
      ),
      fruitCard ? h('p', { class: 'share-lead', text: '열매가 열렸어요! 카드로 자랑해 보세요.' }) : null,
      h('div', { class: 'share-body' },
        h('div', { class: 'card-preview-wrap' }, preview),
        h('div', { class: 'share-controls' },
          h('label', { class: 'switch-row', for: 'wish-toggle' },
            h('span', { text: '카드에 내 소원 적기' }),
            toggle,
            h('span', { class: 'switch', 'aria-hidden': 'true' })
          ),
          switchHelp,
          dlBtn
        )
      ),
      copyBtn,
      previewLink,
      h('p', { class: 'share-note', text: '링크에는 카테고리만 담겨요. 내 소원 내용은 링크에 들어가지 않아요.' }),
      privacyNote()
    );
    view.appendChild(shareSection);

    var resetBtn = h('button', { type: 'button', id: 'reset-btn', class: 'text-btn', text: '다른 소원 심기' });
    resetBtn.addEventListener('click', openResetModal);
    view.appendChild(h('footer', { class: 'footnote' }, resetBtn));

    app.appendChild(view);
    refreshTreeCard();
    if (opts.justPlanted) window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ *
   *  Friend view — cheer a friend's category tree
   * ------------------------------------------------------------------ */

  var friend = null;
  var cheerSeq = 0;

  function onDownloadCheerCard() {
    var canvas = document.getElementById('cheer-preview');
    if (!canvas || canvas.dataset.ready !== 'true') {
      showToast('카드를 만드는 중이에요. 잠시만 기다려 주세요.');
      return;
    }
    downloadCanvas(canvas, 'wish-tree-2027-cheer-' + friend.category + '.png', '응원 카드를 저장했어요. 카톡으로 친구에게 보내 주세요.');
  }

  async function refreshCheerCard() {
    var canvas = document.getElementById('cheer-preview');
    if (!canvas || !friend || friend.cheerIndex < 0) return;
    var seq = ++cheerSeq;
    canvas.dataset.ready = 'pending';
    var dl = document.getElementById('download-cheer');
    if (dl) dl.disabled = true;
    try {
      await drawCheerCard(canvas, { category: friend.category, cheer: CHEERS[friend.cheerIndex] }, function () { return seq !== cheerSeq; });
      if (seq !== cheerSeq) return;
      canvas.dataset.ready = 'true';
      var btn = document.getElementById('download-cheer');
      if (btn) btn.disabled = false;
    } catch (e) {
      if (seq === cheerSeq) {
        canvas.dataset.ready = 'error';
        if (dl) dl.disabled = false;
      }
    }
  }

  function selectCheer(index) {
    if (!friend || !CHEERS[index]) return;
    friend.cheerIndex = index;
    var btns = app.querySelectorAll('.cheer-opt');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-checked', Number(btns[i].getAttribute('data-cheer')) === index ? 'true' : 'false');
    }
    var result = document.getElementById('cheer-result');
    if (result) result.hidden = false;
    refreshCheerCard();
    if (result && typeof result.scrollIntoView === 'function') {
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function renderFriendView(catKey) {
    var cat = CATEGORIES[catKey];
    friend = { category: catKey, watered: false, cheerIndex: -1 };
    cheerSeq++;
    document.documentElement.setAttribute('data-cat', catKey);
    document.title = '친구 ' + cat.name + ' 소원나무 응원하기 · 2027 소원나무';
    clear(app);
    app.dataset.view = 'friend';
    app.setAttribute('data-view', 'friend');
    app.setAttribute('data-cat', catKey);
    app.removeAttribute('data-stage');
    app.appendChild(topbar({ linkHome: true, noChip: true }));

    var view = h('main', { class: 'view view-friend', 'data-view': 'friend', 'data-cat': catKey });

    view.appendChild(h('section', { class: 'hero hero-friend' },
      h('p', { class: 'eyebrow', text: '친구가 심은 2027 소원 씨앗' }),
      h('h1', {}, '친구의 소원나무에', h('br'), '물 한 방울 보태 주세요'),
      h('p', { class: 'lead', text: '응원 한마디를 골라 카드로 보내 주면 마음이 닿아요.' })
    ));

    var sky = h('div', { class: 'tree-sky' });
    var svg = buildTreeSvg(catKey, 6);
    svg.classList.add('anim-pop');
    sky.appendChild(svg);

    var friendStage = h('span', { class: 'friend-stage', id: 'friend-stage', text: cat.stageNames[5] });
    view.appendChild(h('section', { class: 'tree-hero friend-tree', 'aria-label': '친구의 ' + cat.name + ' 소원나무 그림' },
      sky,
      h('div', { class: 'stage-row' },
        h('span', { class: 'stage-badge', id: 'friend-badge', text: cat.cardTitle }),
        friendStage
      ),
      h('p', { class: 'friend-motto', text: '“' + cat.motto + '”' })
    ));

    var waterBtn = h('button', { type: 'button', id: 'cheer-water-btn', class: 'btn btn-primary btn-water' },
      dropIcon(22),
      h('span', { text: '물 한 방울 보태기' })
    );
    view.appendChild(waterBtn);

    view.appendChild(h('p', { class: 'honest-note', id: 'friend-honest', text: '이 물방울은 서버에 저장되지 않아요. 응원 수는 세지 않아요. 대신 마음을 담은 응원 카드를 친구에게 보내 주세요.' }));

    // cheer section (revealed after watering)
    var cheerSection = h('section', { class: 'cheer-section', id: 'cheer-section', hidden: true });
    cheerSection.appendChild(h('h2', { text: '응원 한마디를 골라 주세요' }));

    var optWrap = h('div', { class: 'cheer-options', role: 'radiogroup', 'aria-label': '응원 한마디 고르기' });
    for (var i = 0; i < CHEERS.length; i++) {
      (function (idx) {
        var c = CHEERS[idx];
        var b = h('button', {
          type: 'button',
          class: 'cheer-opt',
          role: 'radio',
          'aria-checked': 'false',
          'data-cheer': String(idx),
          'data-testid': 'cheer-' + idx
        },
          h('span', { class: 'cheer-main', text: c.main }),
          h('span', { class: 'cheer-sub', text: c.sub })
        );
        b.addEventListener('click', function () { selectCheer(idx); });
        optWrap.appendChild(b);
      })(i);
    }
    cheerSection.appendChild(optWrap);

    var cheerCanvas = h('canvas', {
      id: 'cheer-preview',
      class: 'cheer-preview',
      width: String(CARD_W),
      height: String(CARD_H),
      'aria-label': '응원 카드 미리보기'
    });
    var dlCheer = h('button', { type: 'button', id: 'download-cheer', class: 'btn btn-primary', disabled: true, text: '응원 카드 저장 (PNG)' });
    dlCheer.addEventListener('click', onDownloadCheerCard);

    cheerSection.appendChild(h('div', { class: 'cheer-result', id: 'cheer-result', hidden: true },
      h('p', { class: 'result-title', text: '응원 카드가 완성됐어요' }),
      cheerCanvas,
      dlCheer,
      h('p', { class: 'result-help', text: '저장한 카드를 카톡으로 친구에게 보내 주세요.' })
    ));
    view.appendChild(cheerSection);

    view.appendChild(h('a', { class: 'btn btn-secondary cta-own', id: 'cta-own', href: cleanPath(), text: '2027 내 소원 씨앗 심기 →' }));

    waterBtn.addEventListener('click', function () {
      if (!friend || friend.watered) return;
      friend.watered = true;
      waterBtn.disabled = true;
      var lbl = waterBtn.querySelector('span');
      if (lbl) lbl.textContent = '물 한 방울 보탰어요';
      clear(sky);
      var grown = buildTreeSvg(friend.category, 7);
      grown.classList.add('anim-pop');
      sky.appendChild(grown);
      appendWaterFx(sky);
      friendStage.textContent = cat.stageNames[6];
      cheerSection.hidden = false;
      showToast('꽃이 활짝 폈어요! 응원 한마디를 골라 주세요.');
      if (typeof cheerSection.scrollIntoView === 'function') {
        cheerSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    app.appendChild(view);
  }

  /* ------------------------------------------------------------------ *
   *  Router
   * ------------------------------------------------------------------ */

  function route() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      params = null;
    }
    var c = params ? params.get('c') : null;
    if (c && Object.prototype.hasOwnProperty.call(CATEGORIES, c)) {
      renderFriendView(c);
      return;
    }
    state = loadState();
    if (state) {
      selectedCat = state.category;
      renderTreeView();
    } else {
      renderHomeView();
    }
  }

  function init() {
    route();
    window.addEventListener('popstate', route);
  }

  // Read-only builder export (used by QA contact-sheet script; no state access)
  window.WishTree2027 = Object.freeze({
    buildTree: buildTreeSvg,
    categories: CATEGORY_ORDER.slice(),
    cardSize: { width: CARD_W, height: CARD_H },
    storageKey: STORAGE_KEY
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
