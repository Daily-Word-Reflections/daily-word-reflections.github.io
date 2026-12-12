/* Daily Word: share card renderer (vanilla JS, no dependencies).
   makeCard(opts) -> Promise<Blob> (PNG)
   opts: {kind:'verse'|'takeaway'|'saint'|'question', title, text, ref, date, rite:'lat'|'smc'|'smk',
          lang, url, colour:'violet'|'white'|'gold'|'green'|'red'|'rose' (also v w g r), size:'feed'|'story'}
   feed = 1080x1350, story = 1080x1920. Everything is drawn with canvas paths: no images, no network. */
(function (W) {
  "use strict";

  /* Palettes per liturgical colour: two gradient stops, text colour, accent, soft accent */
  var PAL = {
    violet: { a: "#5a2a7a", b: "#2c1240", ink: "#f7f0ff", acc: "#e3c77e", soft: "rgba(255,255,255,.14)" },
    white:  { a: "#fffaf0", b: "#f1e3bf", ink: "#3a2e22", acc: "#a9822f", soft: "rgba(122,90,30,.16)" },
    green:  { a: "#2a6a4a", b: "#123526", ink: "#f2f7f2", acc: "#e3c77e", soft: "rgba(255,255,255,.14)" },
    red:    { a: "#9a2430", b: "#560d16", ink: "#fff4f0", acc: "#f0d28a", soft: "rgba(255,255,255,.14)" },
    rose:   { a: "#f6d3de", b: "#dc9cb2", ink: "#3d1c2a", acc: "#8a3d5a", soft: "rgba(90,30,55,.16)" }
  };
  var ALIAS = { v: "violet", purple: "violet", w: "white", gold: "white", "white/gold": "white", g: "green", r: "red", pink: "rose" };

  /* Kind headings and rite names, 14 languages */
  var KIND = {
    en: { verse: "Word of the Day", takeaway: "Today's Takeaway", saint: "Saint of the Day", question: "A Question to Ponder" },
    ml: { verse: "ഇന്നത്തെ വചനം", takeaway: "ഇന്നു മനസ്സിൽ സൂക്ഷിക്കാൻ", saint: "ഇന്നത്തെ വിശുദ്ധ സ്മരണ", question: "ധ്യാനിക്കാൻ ഒരു ചോദ്യം" },
    ta: { verse: "இன்றைய இறைவார்த்தை", takeaway: "இன்றைய சிந்தனை", saint: "இன்றைய புனிதர்", question: "சிந்திக்க ஒரு கேள்வி" },
    hi: { verse: "आज का वचन", takeaway: "आज का संदेश", saint: "आज के संत", question: "मनन के लिए एक प्रश्न" },
    te: { verse: "నేటి వాక్యం", takeaway: "నేటి సందేశం", saint: "నేటి పునీతులు", question: "ధ్యానించడానికి ఒక ప్రశ్న" },
    kn: { verse: "ಇಂದಿನ ವಾಕ್ಯ", takeaway: "ಇಂದಿನ ಸಂದೇಶ", saint: "ಇಂದಿನ ಸಂತರು", question: "ಧ್ಯಾನಿಸಲು ಒಂದು ಪ್ರಶ್ನೆ" },
    de: { verse: "Wort des Tages", takeaway: "Impuls für heute", saint: "Tagesheilige", question: "Eine Frage zum Nachdenken" },
    it: { verse: "Parola del giorno", takeaway: "Il pensiero di oggi", saint: "Santo del giorno", question: "Una domanda per meditare" },
    es: { verse: "Palabra del día", takeaway: "Idea para hoy", saint: "Santo del día", question: "Una pregunta para meditar" },
    pt: { verse: "Palavra do dia", takeaway: "Ideia para hoje", saint: "Santo do dia", question: "Uma pergunta para meditar" },
    fr: { verse: "Parole du jour", takeaway: "À retenir aujourd'hui", saint: "Saint du jour", question: "Une question pour méditer" },
    tl: { verse: "Salita ng Araw", takeaway: "Aral para sa araw na ito", saint: "Santo ng Araw", question: "Isang tanong na pagnilayan" },
    sw: { verse: "Neno la Siku", takeaway: "Ujumbe wa leo", saint: "Mtakatifu wa Siku", question: "Swali la kutafakari" },
    pl: { verse: "Słowo na dziś", takeaway: "Myśl na dziś", saint: "Święty dnia", question: "Pytanie do rozważenia" }
  };
  var RITE = {
    en: { lat: "Roman Rite", smc: "Syro-Malabar", smk: "Syro-Malankara" },
    ml: { lat: "ലത്തീൻ റീത്ത്", smc: "സീറോ മലബാർ", smk: "സീറോ മലങ്കര" },
    ta: { lat: "இலத்தீன் வழிபாட்டு முறை", smc: "சீரோ மலபார்", smk: "சீரோ மலங்கரா" },
    hi: { lat: "लैटिन रीति", smc: "सीरो-मालाबार", smk: "सीरो-मलंकरा" },
    te: { lat: "లాటిన్ రీతి", smc: "సీరో మలబార్", smk: "సీరో మలంకర" },
    kn: { lat: "ಲ್ಯಾಟಿನ್ ವಿಧಿ", smc: "ಸಿರೋ ಮಲಬಾರ್", smk: "ಸಿರೋ ಮಲಂಕರ" },
    de: { lat: "Römischer Ritus", smc: "Syro-Malabarisch", smk: "Syro-Malankarisch" },
    it: { lat: "Rito romano", smc: "Siro-malabarese", smk: "Siro-malankarese" },
    es: { lat: "Rito romano", smc: "Siro-malabar", smk: "Siro-malankar" },
    pt: { lat: "Rito romano", smc: "Siro-malabar", smk: "Siro-malancar" },
    fr: { lat: "Rite romain", smc: "Syro-malabar", smk: "Syro-malankar" },
    tl: { lat: "Ritong Romano", smc: "Syro-Malabar", smk: "Syro-Malankara" },
    sw: { lat: "Riti ya Kirumi", smc: "Siro-Malabar", smk: "Siro-Malankara" },
    pl: { lat: "Obrządek rzymski", smc: "Syromalabarski", smk: "Syromalankarski" }
  };

  /* Font stacks: script font first (Noto, then iOS / Android / Windows system fonts), FreeSerif/FreeSans last. */
  var LATS = '"Noto Serif","Spectral",Georgia,"Times New Roman",FreeSerif,serif';
  var LATN = '"Noto Sans","IBM Plex Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,FreeSans,sans-serif';
  var FONTS = {
    ml: { serif: '"Noto Serif Malayalam","Noto Sans Malayalam","Malayalam Sangam MN","Manjari",Kartika,FreeSerif,serif',
          sans: '"Noto Sans Malayalam","Malayalam Sangam MN",Kartika,"Nirmala UI",FreeSans,sans-serif' },
    ta: { serif: '"Noto Serif Tamil","Noto Sans Tamil","Tamil Sangam MN",Latha,"Nirmala UI",FreeSerif,serif',
          sans: '"Noto Sans Tamil","Tamil Sangam MN",Latha,"Nirmala UI",FreeSans,sans-serif' },
    hi: { serif: '"Noto Serif Devanagari","Noto Sans Devanagari","Kohinoor Devanagari","Devanagari Sangam MN",Mangal,"Nirmala UI",FreeSerif,serif',
          sans: '"Noto Sans Devanagari","Kohinoor Devanagari","Devanagari Sangam MN",Mangal,"Nirmala UI",FreeSans,sans-serif' },
    te: { serif: '"Noto Serif Telugu","Noto Sans Telugu","Kohinoor Telugu","Telugu Sangam MN",Gautami,"Nirmala UI",FreeSerif,serif',
          sans: '"Noto Sans Telugu","Kohinoor Telugu","Telugu Sangam MN",Gautami,"Nirmala UI",FreeSans,sans-serif' },
    kn: { serif: '"Noto Serif Kannada","Noto Sans Kannada","Kannada Sangam MN",Tunga,"Nirmala UI",FreeSerif,serif',
          sans: '"Noto Sans Kannada","Kannada Sangam MN",Tunga,"Nirmala UI",FreeSans,sans-serif' }
  };
  var INDIC = { ml: 1, ta: 1, hi: 1, te: 1, kn: 1 };
  function fontsFor(lang) { return FONTS[lang] || { serif: LATS, sans: LATN }; }

  /* ---------- text wrapping (word segments via Intl.Segmenter when present, graphemes for long words) ---------- */
  function words(text, lang) {
    var out = [];
    if (W.Intl && Intl.Segmenter) {
      try {
        var it = new Intl.Segmenter(lang || "en", { granularity: "word" }).segment(text), cur = "";
        for (var s of it) {
          /* attach punctuation and spaces to the preceding chunk so breaks fall after spaces */
          if (/^\s+$/.test(s.segment)) { cur += s.segment; out.push(cur); cur = ""; }
          else cur += s.segment;
        }
        if (cur) out.push(cur);
        return out;
      } catch (e) {}
    }
    return text.split(/(?<=\s)/);
  }
  function graphemes(w, lang) {
    if (W.Intl && Intl.Segmenter) { try { return Array.from(new Intl.Segmenter(lang || "en", { granularity: "grapheme" }).segment(w), function (x) { return x.segment; }); } catch (e) {} }
    return Array.from(w);
  }
  function wrap(ctx, text, maxW, lang) {
    var lines = [];
    String(text || "").split(/\n/).forEach(function (para) {
      var line = "";
      words(para, lang).forEach(function (w) {
        var test = line + w;
        if (ctx.measureText(test.trimEnd()).width <= maxW || !line) {
          if (ctx.measureText(test.trimEnd()).width > maxW && !line) {
            /* a single word wider than the line: break by grapheme cluster (never inside a conjunct) */
            var part = "";
            graphemes(w, lang).forEach(function (g) {
              if (ctx.measureText(part + g).width > maxW && part) { lines.push(part); part = g; } else part += g;
            });
            line = part;
          } else line = test;
        } else { lines.push(line.trimEnd()); line = w; }
      });
      lines.push(line.trimEnd());
    });
    return lines;
  }

  /* ---------- drawing helpers ---------- */
  function latinCross(ctx, cx, cy, h, col) {
    var w = h * 0.62, t = h * 0.1, bar = cy - h * 0.18;
    ctx.save(); ctx.fillStyle = col;
    ctx.beginPath();
    rr(ctx, cx - t / 2, cy - h / 2, t, h, t * 0.25);
    rr(ctx, cx - w / 2, bar - t / 2, w, t, t * 0.25);
    ctx.fill(); ctx.restore();
  }
  function rr(ctx, x, y, w, h, r) { ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  /* Abstract St Thomas style cross: equal-ish arms that flare outwards, each ending in three small buds,
     resting on two gentle leaf curves. Drawn from simple geometry, not traced from any artwork. */
  function thomasCross(ctx, cx, cy, h, col) {
    var s = h / 2, n = s * 0.09, f = s * 0.2;
    ctx.save(); ctx.translate(cx, cy - s * 0.12); ctx.fillStyle = col; ctx.strokeStyle = col;
    var arms = [[0, -1, 0.82], [1, 0, 0.62], [0, 1, 0.82], [-1, 0, 0.62]];
    arms.forEach(function (a) {
      var dx = a[0], dy = a[1], L = s * a[2], px = -dy, py = dx;
      ctx.beginPath();
      ctx.moveTo(px * n, py * n);
      ctx.quadraticCurveTo(dx * L * 0.6 + px * n, dy * L * 0.6 + py * n, dx * L + px * f, dy * L + py * f);
      ctx.lineTo(dx * L - px * f, dy * L - py * f);
      ctx.quadraticCurveTo(dx * L * 0.6 - px * n, dy * L * 0.6 - py * n, -px * n, -py * n);
      ctx.closePath(); ctx.fill();
      /* three buds */
      var r = s * 0.075;
      [[0, 1.15], [1, 0.55], [-1, 0.55]].forEach(function (b) {
        ctx.beginPath();
        ctx.arc(dx * (L + r * b[1] * 1.2) + px * b[0] * f * 0.85, dy * (L + r * b[1] * 1.2) + py * b[0] * f * 0.85, r, 0, Math.PI * 2);
        ctx.fill();
      });
    });
    ctx.beginPath(); ctx.arc(0, 0, n * 1.5, 0, Math.PI * 2); ctx.fill();
    /* two leaf curves beneath */
    ctx.lineWidth = Math.max(2, s * 0.05); ctx.lineCap = "round";
    var base = s * 0.82 + s * 0.42;
    [-1, 1].forEach(function (k) {
      ctx.beginPath(); ctx.moveTo(0, base);
      ctx.quadraticCurveTo(k * s * 0.4, base + s * 0.02, k * s * 0.7, base - s * 0.3); ctx.stroke();
    });
    ctx.restore();
  }
  /* Small site mark: circle with a cross inside */
  function mark(ctx, cx, cy, r, col, lw) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || r * 0.14; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.62); ctx.lineTo(cx, cy + r * 0.62);
    ctx.moveTo(cx - r * 0.42, cy - r * 0.16); ctx.lineTo(cx + r * 0.42, cy - r * 0.16); ctx.stroke();
    ctx.restore();
  }

  /* Even out line lengths (like CSS text-wrap: balance): narrowest width that keeps the same line count */
  function balance(ctx, text, maxW, lang, lines) {
    var n = lines.length; if (n < 2) return lines;
    var lo = maxW * 0.5, hi = maxW, best = lines;
    for (var i = 0; i < 12; i++) {
      var mid = (lo + hi) / 2, t = wrap(ctx, text, mid, lang);
      if (t.length <= n) { best = t; hi = mid; } else lo = mid;
    }
    return best;
  }
  function fitText(ctx, text, family, weight, maxW, maxH, start, min, lh, lang) {
    var fs = start, lines;
    for (; fs >= min; fs -= 2) {
      ctx.font = weight + " " + fs + "px " + family;
      lines = wrap(ctx, text, maxW, lang);
      if (lines.length * fs * lh <= maxH) return { fs: fs, lines: lines };
    }
    ctx.font = weight + " " + min + "px " + family;
    lines = wrap(ctx, text, maxW, lang);
    var maxL = Math.max(1, Math.floor(maxH / (min * lh)));
    if (lines.length > maxL) { lines = lines.slice(0, maxL); lines[maxL - 1] = lines[maxL - 1].replace(/\s*\S*$/, "") + " …"; }
    return { fs: min, lines: lines };
  }

  function shortHost(url) { try { var u = new URL(url); return u.host + (u.pathname === "/" ? "" : ""); } catch (e) { return "dailywordreflections.org"; } }

  function draw(o) {
    var Wd = 1080, Ht = o.size === "story" ? 1920 : 1350, story = o.size === "story";
    var lang = o.lang || "en", f = fontsFor(lang), ind = !!INDIC[lang];
    var key = String(o.colour || "white").toLowerCase(); key = ALIAS[key] || key; var P = PAL[key] || PAL.white;
    var cv = document.createElement("canvas"); cv.width = Wd; cv.height = Ht;
    var c = cv.getContext("2d");
    c.textBaseline = "alphabetic";

    /* background: gentle diagonal gradient plus a soft radial glow near the top */
    var g = c.createLinearGradient(0, 0, Wd * 0.4, Ht); g.addColorStop(0, P.a); g.addColorStop(1, P.b);
    c.fillStyle = g; c.fillRect(0, 0, Wd, Ht);
    var rg = c.createRadialGradient(Wd / 2, Ht * 0.16, 10, Wd / 2, Ht * 0.16, Wd * 0.75);
    rg.addColorStop(0, "rgba(255,255,255,.16)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = rg; c.fillRect(0, 0, Wd, Ht);
    /* inner frame */
    c.strokeStyle = P.soft; c.lineWidth = 3; c.strokeRect(44, 44, Wd - 88, Ht - 88);

    /* faint corner watermark */
    c.save(); c.globalAlpha = 0.055; mark(c, Wd - 70, Ht - 330, 210, P.ink, 22); c.restore();

    var pad = 110, maxW = Wd - pad * 2, y = story ? 250 : 170;
    /* rite motif */
    var mh = story ? 170 : 140;
    if (o.rite === "smc" || o.rite === "smk") thomasCross(c, Wd / 2, y, mh, P.acc); else latinCross(c, Wd / 2, y, mh, P.acc);
    y += mh / 2 + (story ? 90 : 70);

    c.textAlign = "center"; c.fillStyle = P.acc;
    /* kind heading (letter spaced for Latin scripts only) */
    var kl = o.heading || (KIND[lang] || KIND.en)[o.kind] || (KIND[lang] || KIND.en).verse;
    c.font = "600 " + (ind ? 34 : 32) + "px " + f.sans;
    if (!ind) { try { c.letterSpacing = "4px"; } catch (e) {} kl = kl.toUpperCase(); }
    c.fillText(kl, Wd / 2, y); try { c.letterSpacing = "0px"; } catch (e) {}
    y += 34;
    c.fillStyle = P.acc; c.fillRect(Wd / 2 - 60, y, 120, 3); y += 40;

    /* content block (title, text, reference, date line) is centred as a whole between heading and footer */
    var footTop = Ht - (story ? 300 : 230), top = y;
    var tlh = ind ? 1.45 : 1.25, tt = null, titleH = 0;
    if (o.title) {
      tt = fitText(c, o.title, f.serif, "700", maxW, story ? 240 : 180, ind ? 52 : 58, 38, tlh, lang);
      titleH = tt.lines.length * tt.fs * tlh + 34;
    }
    var refH = o.ref ? 70 : 0, metaH = (o.date || o.rite) ? 56 : 0;
    var avail = footTop - top - titleH - refH - metaH - 40;
    var body = String(o.text || "");
    if (o.kind === "verse" && body) body = "\u201C" + body.replace(/^["\u201C]|["\u201D]$/g, "") + "\u201D";
    var lh = ind ? 1.62 : 1.42, bw8 = o.kind === "question" ? "600" : "400";
    var bt = fitText(c, body, f.serif, bw8, maxW, avail, story ? (ind ? 70 : 80) : (ind ? 54 : 62), ind ? 30 : 32, lh, lang);
    c.font = bw8 + " " + bt.fs + "px " + f.serif; bt.lines = balance(c, body, maxW, lang, bt.lines);
    var bodyH = bt.lines.length * bt.fs * lh;
    var total = titleH + bodyH + 20 + refH + metaH;
    y = top + Math.max(0, (footTop - top - total) * 0.45);

    if (tt) {
      c.fillStyle = P.ink; c.font = "700 " + tt.fs + "px " + f.serif;
      tt.lines = balance(c, o.title, maxW, lang, tt.lines);
      tt.lines.forEach(function (l) { y += tt.fs * tlh; c.fillText(l, Wd / 2, y - tt.fs * 0.28); });
      y += 34;
    }
    c.fillStyle = P.ink; c.font = bw8 + " " + bt.fs + "px " + f.serif;
    bt.lines.forEach(function (l) { y += bt.fs * lh; c.fillText(l, Wd / 2, y - bt.fs * (lh - 1) / 2 - bt.fs * 0.2); });
    y += 20;

    if (o.ref) {
      c.fillStyle = P.acc; c.font = (ind ? "600 " : "italic 600 ") + "36px " + f.serif;
      var rl = wrap(c, o.ref, maxW, lang)[0]; c.fillText(rl, Wd / 2, y + 40); y += refH;
    }
    if (o.date || o.rite) {
      var rn = o.riteName || ((RITE[lang] || RITE.en)[o.rite] || "");
      var meta = [o.date, rn].filter(Boolean).join("  \u00B7  ");
      c.fillStyle = P.ink; c.globalAlpha = 0.78; c.font = "500 30px " + f.sans;
      c.fillText(wrap(c, meta, maxW, lang)[0], Wd / 2, y + 36); c.globalAlpha = 1;
    }

    /* footer: mark + Daily Word + site address */
    var fy = Ht - (story ? 190 : 130);
    c.fillStyle = P.soft; c.fillRect(pad, fy - 70, maxW, 2);
    c.font = "700 40px " + LATS; var bw = c.measureText("Daily Word").width;
    var total = 56 + 20 + bw, fx = Wd / 2 - total / 2;
    mark(c, fx + 28, fy - 13, 26, P.acc, 4.5);
    c.textAlign = "left"; c.fillStyle = P.ink; c.fillText("Daily Word", fx + 76, fy);
    c.textAlign = "center"; c.globalAlpha = 0.75; c.font = "500 28px " + LATN;
    c.fillText(shortHost(o.url || "https://dailywordreflections.org/"), Wd / 2, fy + 48); c.globalAlpha = 1;
    return cv;
  }

  /* Make sure the script fonts are ready before drawing (system fonts resolve at once; harmless if absent). */
  function ready(o) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var f = fontsFor(o.lang), sample = (o.title || "") + (o.text || "").slice(0, 40);
    return Promise.all([document.fonts.load("400 40px " + f.serif, sample), document.fonts.load("700 40px " + f.serif, sample), document.fonts.load("500 30px " + f.sans, sample)]).catch(function () {});
  }

  function makeCard(o) {
    o = o || {};
    return ready(o).then(function () {
      var cv = draw(o);
      return new Promise(function (res, rej) {
        if (cv.toBlob) cv.toBlob(function (b) { b ? res(b) : rej(new Error("toBlob failed")); }, "image/png");
        else { try { var d = atob(cv.toDataURL("image/png").split(",")[1]), a = new Uint8Array(d.length); for (var i = 0; i < d.length; i++) a[i] = d.charCodeAt(i); res(new Blob([a], { type: "image/png" })); } catch (e) { rej(e); } }
      });
    });
  }
  /* For previews: returns the canvas itself */
  function makeCardCanvas(o) { return ready(o || {}).then(function () { return draw(o || {}); }); }

  W.makeCard = makeCard;
  W.makeCardCanvas = makeCardCanvas;
  W.CARD_KIND = KIND; W.CARD_RITE = RITE;
})(window);
