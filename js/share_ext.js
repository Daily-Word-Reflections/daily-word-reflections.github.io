/* Daily Word: share bar extensions (vanilla JS, no dependencies).
   Adds Facebook, Viber, Instagram (image card) and Print / Save PDF buttons to the output of shareBar().
   Needs card.js (makeCard) for the Instagram button. Uses the page globals S, SITE and gtag when present. */
(function (W) {
  "use strict";

  var LABELS = {
    en: { facebook: "Share on Facebook", viber: "Share on Viber", instagram: "Image for Instagram", print: "Print or save as PDF",
          making: "Preparing the image...", igSaved: "Image saved and caption copied. Open Instagram, add the image and paste the caption.", captionCopied: "Caption copied. Paste it in Instagram." },
    ml: { facebook: "ഫേസ്ബുക്കിൽ പങ്കിടുക", viber: "വൈബറിൽ പങ്കിടുക", instagram: "ഇൻസ്റ്റഗ്രാമിനുള്ള ചിത്രം", print: "പ്രിന്റ് ചെയ്യുക അല്ലെങ്കിൽ PDF ആയി സൂക്ഷിക്കുക",
          making: "ചിത്രം തയ്യാറാക്കുന്നു...", igSaved: "ചിത്രം സേവ് ചെയ്തു, അടിക്കുറിപ്പ് കോപ്പി ചെയ്തു. ഇൻസ്റ്റഗ്രാം തുറന്ന് ചിത്രം ചേർത്ത് അടിക്കുറിപ്പ് പേസ്റ്റ് ചെയ്യുക.", captionCopied: "അടിക്കുറിപ്പ് കോപ്പി ചെയ്തു. ഇൻസ്റ്റഗ്രാമിൽ പേസ്റ്റ് ചെയ്യുക." },
    ta: { facebook: "ஃபேஸ்புக்கில் பகிருங்கள்", viber: "வைபரில் பகிருங்கள்", instagram: "இன்ஸ்டாகிராமுக்கான படம்", print: "அச்சிடுங்கள் அல்லது PDF ஆகச் சேமியுங்கள்",
          making: "படம் தயாராகிறது...", igSaved: "படம் சேமிக்கப்பட்டது, விளக்கவுரை நகலெடுக்கப்பட்டது. இன்ஸ்டாகிராமைத் திறந்து படத்தைச் சேர்த்து விளக்கவுரையை ஒட்டுங்கள்.", captionCopied: "விளக்கவுரை நகலெடுக்கப்பட்டது. இன்ஸ்டாகிராமில் ஒட்டுங்கள்." },
    hi: { facebook: "फ़ेसबुक पर साझा करें", viber: "वाइबर पर साझा करें", instagram: "इंस्टाग्राम के लिए चित्र", print: "प्रिंट करें या PDF में सहेजें",
          making: "चित्र तैयार हो रहा है...", igSaved: "चित्र सहेज लिया गया और कैप्शन कॉपी हो गया। इंस्टाग्राम खोलें, चित्र जोड़ें और कैप्शन पेस्ट करें।", captionCopied: "कैप्शन कॉपी हो गया। इसे इंस्टाग्राम में पेस्ट करें।" },
    te: { facebook: "ఫేస్‌బుక్‌లో పంచుకోండి", viber: "వైబర్‌లో పంచుకోండి", instagram: "ఇన్‌స్టాగ్రామ్ కోసం చిత్రం", print: "ప్రింట్ చేయండి లేదా PDFగా దాచుకోండి",
          making: "చిత్రం సిద్ధమవుతోంది...", igSaved: "చిత్రం సేవ్ అయింది, క్యాప్షన్ కాపీ అయింది. ఇన్‌స్టాగ్రామ్ తెరిచి చిత్రాన్ని జోడించి క్యాప్షన్ పేస్ట్ చేయండి.", captionCopied: "క్యాప్షన్ కాపీ అయింది. ఇన్‌స్టాగ్రామ్‌లో పేస్ట్ చేయండి." },
    kn: { facebook: "ಫೇಸ್‌ಬುಕ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ", viber: "ವೈಬರ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ", instagram: "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ಗಾಗಿ ಚಿತ್ರ", print: "ಮುದ್ರಿಸಿ ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಿ",
          making: "ಚಿತ್ರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...", igSaved: "ಚಿತ್ರ ಉಳಿಸಲಾಗಿದೆ, ಶೀರ್ಷಿಕೆ ನಕಲಿಸಲಾಗಿದೆ. ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ತೆರೆದು ಚಿತ್ರ ಸೇರಿಸಿ, ಶೀರ್ಷಿಕೆಯನ್ನು ಅಂಟಿಸಿ.", captionCopied: "ಶೀರ್ಷಿಕೆ ನಕಲಿಸಲಾಗಿದೆ. ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ಅಂಟಿಸಿ." },
    de: { facebook: "Auf Facebook teilen", viber: "Über Viber teilen", instagram: "Bild für Instagram", print: "Drucken oder als PDF sichern",
          making: "Bild wird erstellt...", igSaved: "Bild gespeichert, Bildtext kopiert. Instagram öffnen, Bild wählen und den Text einfügen.", captionCopied: "Bildtext kopiert. In Instagram einfügen." },
    it: { facebook: "Condividi su Facebook", viber: "Condividi su Viber", instagram: "Immagine per Instagram", print: "Stampa o salva in PDF",
          making: "Preparo l'immagine...", igSaved: "Immagine salvata e didascalia copiata. Apri Instagram, scegli l'immagine e incolla la didascalia.", captionCopied: "Didascalia copiata. Incollala su Instagram." },
    es: { facebook: "Compartir en Facebook", viber: "Compartir en Viber", instagram: "Imagen para Instagram", print: "Imprimir o guardar en PDF",
          making: "Preparando la imagen...", igSaved: "Imagen guardada y texto copiado. Abra Instagram, elija la imagen y pegue el texto.", captionCopied: "Texto copiado. Péguelo en Instagram." },
    pt: { facebook: "Partilhar no Facebook", viber: "Partilhar no Viber", instagram: "Imagem para o Instagram", print: "Imprimir ou guardar em PDF",
          making: "A preparar a imagem...", igSaved: "Imagem guardada e legenda copiada. Abra o Instagram, escolha a imagem e cole a legenda.", captionCopied: "Legenda copiada. Cole-a no Instagram." },
    fr: { facebook: "Partager sur Facebook", viber: "Partager sur Viber", instagram: "Image pour Instagram", print: "Imprimer ou enregistrer en PDF",
          making: "Préparation de l'image...", igSaved: "Image enregistrée et légende copiée. Ouvrez Instagram, choisissez l'image et collez la légende.", captionCopied: "Légende copiée. Collez-la dans Instagram." },
    tl: { facebook: "Ibahagi sa Facebook", viber: "Ibahagi sa Viber", instagram: "Larawan para sa Instagram", print: "I-print o i-save bilang PDF",
          making: "Inihahanda ang larawan...", igSaved: "Na-save ang larawan at nakopya ang caption. Buksan ang Instagram, piliin ang larawan at i-paste ang caption.", captionCopied: "Nakopya ang caption. I-paste ito sa Instagram." },
    sw: { facebook: "Shiriki kwenye Facebook", viber: "Shiriki kwenye Viber", instagram: "Picha ya Instagram", print: "Chapisha au hifadhi kama PDF",
          making: "Inaandaa picha...", igSaved: "Picha imehifadhiwa na maelezo yamenakiliwa. Fungua Instagram, chagua picha na ubandike maelezo.", captionCopied: "Maelezo yamenakiliwa. Yabandike kwenye Instagram." },
    pl: { facebook: "Udostępnij na Facebooku", viber: "Wyślij przez Vibera", instagram: "Obraz na Instagram", print: "Drukuj lub zapisz jako PDF",
          making: "Przygotowuję obraz...", igSaved: "Obraz zapisany, opis skopiowany. Otwórz Instagram, wybierz obraz i wklej opis.", captionCopied: "Opis skopiowany. Wklej go na Instagramie." }
  };
  /* Native language names for the print header */
  var LANGN = { en: "English", ml: "മലയാളം", ta: "தமிழ்", hi: "हिन्दी", te: "తెలుగు", kn: "ಕನ್ನಡ", de: "Deutsch", it: "Italiano", es: "Español", pt: "Português", fr: "Français", tl: "Tagalog", sw: "Kiswahili", pl: "Polski" };

  function lang() { return (W.S && W.S.lang) || document.documentElement.lang || "en"; }
  function L(k, lg) { var t = LABELS[lg || lang()] || LABELS.en; return t[k] || LABELS.en[k]; }
  function site() { return W.SITE || "https://dailywordreflections.org/"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- UTM helpers ---------- */
  /* Adds utm_source / utm_medium to one URL, before any #hash, and never twice. */
  function utmUrl(u, source, medium) {
    if (!u || /[?&]utm_source=/.test(u)) return u;
    var h = "", i = u.indexOf("#"); if (i >= 0) { h = u.slice(i); u = u.slice(0, i); }
    return u + (u.indexOf("?") >= 0 ? "&" : "?") + "utm_source=" + encodeURIComponent(source) + "&utm_medium=" + encodeURIComponent(medium || "share") + h;
  }
  /* Adds UTM to the site URLs inside a longer text, leaving the words untouched.
     Only links to our own site are tagged; trailing punctuation stays outside the URL. */
  function utmInText(text, source, medium) {
    var base = site().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var re = new RegExp(base + "[^\\s<>\"']*", "g");
    return String(text || "").replace(re, function (m) {
      var tail = (m.match(/[).,;:!?]+$/) || [""])[0];
      return utmUrl(m.slice(0, m.length - tail.length), source, medium) + tail;
    });
  }
  /* Ready-made share links (use these inside shareBar in place of the old utm(txt,...) calls) */
  function waHref(text) { return "https://wa.me/?text=" + encodeURIComponent(utmInText(text, "whatsapp", "share")); }
  function tgHref(url, text) {
    return "https://t.me/share/url?url=" + encodeURIComponent(utmUrl(url, "telegram", "share")) +
      (text ? "&text=" + encodeURIComponent(utmInText(text, "telegram", "share")) : "");
  }
  function fbHref(url) { return "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(utmUrl(url, "facebook", "social")); }
  function viberHref(text) { return "viber://forward?text=" + encodeURIComponent(utmInText(text, "viber", "share")); }

  /* ---------- icons (simple shapes, 24px grid) ---------- */
  var IC = {
    fb: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#fff" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/></svg>',
    vb: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" d="M12 2.8c5.2 0 8.4 2.4 8.4 7.6s-3.2 7.6-8.4 7.6c-.8 0-1.5 0-2.2-.1L6.6 21v-3.6c-2-1.2-3-3.5-3-7 0-5.2 3.2-7.6 8.4-7.6z"/><path fill="#fff" d="M9.1 7.2c.3-.2.7-.1.9.2l.9 1.4c.2.3.1.7-.1.9l-.5.4c.4 1 1.2 1.9 2.2 2.4l.4-.5c.2-.3.6-.3.9-.1l1.4.9c.3.2.4.6.2.9l-.4.6c-.3.5-.9.7-1.5.5-2.2-.8-3.9-2.5-4.7-4.7-.2-.6 0-1.2.5-1.5z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="17.2" cy="6.8" r="1.2" fill="#fff"/></svg>',
    pr: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4.5A1.5 1.5 0 0 1 3 15.5v-5A2.5 2.5 0 0 1 5.5 8h13a2.5 2.5 0 0 1 2.5 2.5v5a1.5 1.5 0 0 1-1.5 1.5H17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><rect x="7" y="13.5" width="10" height="7.5" rx="1" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>'
  };

  /* Small CSS added once; colours follow the existing .shb pattern */
  var CSS = ".shb.fbs{background:#1877F2}.shb.vb{background:#7360F2}" +
    ".shb.igs{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%);border:0;cursor:pointer}" +
    ".shb.pr{background:var(--paper,#fff);color:var(--ink,#222)!important;border:1px solid var(--rule,#ccc);cursor:pointer}" +
    ".shb.igs[aria-busy=true]{opacity:.6}" +
    ".shx-toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:90;max-width:min(92vw,460px);padding:11px 16px;border-radius:12px;background:var(--ink,#222);color:var(--paper,#fff);font:500 14px/1.45 var(--sans,system-ui,sans-serif);box-shadow:0 6px 22px rgba(0,0,0,.25);text-align:center}" +
    "@media print{.shx-toast{display:none!important}}";
  function injectCss() {
    if (document.getElementById("shx-css")) return;
    var st = document.createElement("style"); st.id = "shx-css"; st.textContent = CSS; document.head.appendChild(st);
  }

  /* ---------- context registry (what the Instagram and Print buttons need) ---------- */
  var CTX = [], CACHE = {};
  /* o: {url, title, text (for Facebook/Viber message), hook (one line for the caption), lang,
         card: {kind, title, text, ref, date, rite, colour, size}, print: {title, date, rite, lang}} */
  function shareExtButtons(o) {
    injectCss();
    o = o || {};
    var lg = o.lang || lang(), url = o.url || site();
    var msg = o.text ? o.text + (o.text.indexOf(url) < 0 ? "\n" + url : "") : (o.title ? o.title + "\n" + url : url);
    var id = CTX.push(o) - 1;
    function a(cls, href, k, ic) { var t = esc(L(k, lg)); return '<a class="shb ' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="' + t + '" title="' + t + '">' + ic + "</a>"; }
    function b(cls, k, ic) { var t = esc(L(k, lg)); return '<button type="button" class="shb ' + cls + '" data-sx="' + id + '" aria-label="' + t + '" title="' + t + '">' + ic + "</button>"; }
    return a("fbs", fbHref(url), "facebook", IC.fb) +
      a("vb", viberHref(msg), "viber", IC.vb) +
      b("igs", "instagram", IC.ig) +
      b("pr", "print", IC.pr);
  }
  /* Wraps the site's shareBar(): same arguments, plus o for the new buttons.
     The new buttons go after Copy link and before the channel button. */
  function shareBarExt(title, C, X, LNK, o) {
    var html = W.shareBar(title, C, X, LNK);
    o = o || {}; if (!o.url) o.url = LNK || (site() + "?d=" + W.S.date + "&r=" + W.S.rite + "&l=" + W.S.lang);
    if (!o.title) o.title = title;
    var extra = shareExtButtons(o), at = html.indexOf('<a class="shb chf"');
    if (at < 0) at = html.lastIndexOf("</div>");
    return html.slice(0, at) + extra + html.slice(at);
  }

  /* ---------- Instagram ---------- */
  function caption(o) {
    var hook = o.hook || firstLine((o.card && o.card.text) || o.text || "");
    return [o.title || (o.card && o.card.title) || "", hook, utmUrl(o.url || site(), "instagram", "social")].filter(Boolean).join("\n");
  }
  function firstLine(t) {
    t = String(t).replace(/\s+/g, " ").trim();
    var m = t.match(/^(.{20,140}?[.!?।॥])(\s|$)/); if (m) return m[1];
    return t.length > 140 ? t.slice(0, 137).replace(/\s+\S*$/, "") + "..." : t;
  }
  function cardOpts(o) {
    var c = {}, k; for (k in (o.card || {})) c[k] = o.card[k];
    c.lang = c.lang || o.lang || lang(); c.url = c.url || o.url || site(); c.title = c.title || o.title;
    c.size = c.size || "feed";
    return c;
  }
  function blobFor(id) {
    if (!CACHE[id]) CACHE[id] = W.makeCard(cardOpts(CTX[id])).catch(function (e) { delete CACHE[id]; throw e; });
    return CACHE[id];
  }
  function copyText(t) {
    function fb() { var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); return Promise.resolve(); }
    try { return navigator.clipboard.writeText(t).catch(fb); } catch (e) { return fb(); }
  }
  function download(blob, name) {
    var u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }
  var tt;
  function toast(msg) {
    var el = document.querySelector(".shx-toast");
    if (!el) { el = document.createElement("div"); el.className = "shx-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.hidden = false; clearTimeout(tt); tt = setTimeout(function () { el.hidden = true; }, 6000);
  }
  function shareInstagram(id, btn) {
    var o = CTX[id], lg = o.lang || lang(), cap = caption(o);
    var day = o.isoDate || (W.S && W.S.date) || new Date().toISOString().slice(0, 10);
    var name = "daily-word-" + String(day).replace(/[^0-9A-Za-z-]+/g, "-") + "-" + ((o.card && o.card.kind) || "verse") + "-" + lg + ".png";
    if (btn) btn.setAttribute("aria-busy", "true");
    copyText(cap); /* inside the tap, so the clipboard accepts it */
    return blobFor(id).then(function (blob) {
      var file = null;
      try { file = new File([blob], name, { type: "image/png" }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        toast(L("captionCopied", lg));
        return navigator.share({ files: [file], title: o.title || "Daily Word", text: cap }).catch(function (e) {
          if (e && e.name === "AbortError") return;
          download(blob, name); toast(L("igSaved", lg));
        });
      }
      download(blob, name); toast(L("igSaved", lg));
    }).catch(function () { toast(L("captionCopied", lg)); })
      .then(function () { if (btn) btn.removeAttribute("aria-busy"); });
  }

  /* ---------- Print / Save PDF ---------- */
  /* meta: {title, date, rite (name), lang, url}. Fills the data attributes print.css reads, opens collapsed
     sections in the reading card while printing, then restores them. */
  function preparePrint(meta) {
    meta = meta || {};
    var b = document.body, lg = meta.lang || lang();
    var url = meta.url || location.href;
    b.setAttribute("data-print-url", url);
    b.setAttribute("data-print-title", meta.title || document.title || "");
    var rn = meta.rite || "";
    if (rn && W.CARD_RITE && W.CARD_RITE[lg] && W.CARD_RITE[lg][rn]) rn = W.CARD_RITE[lg][rn];
    b.setAttribute("data-print-meta", [meta.date, rn, LANGN[lg] || lg].filter(Boolean).join("  ·  "));
    b.setAttribute("lang", lg);
  }
  var opened = [];
  W.addEventListener("beforeprint", function () {
    if (!document.body.hasAttribute("data-print-url")) preparePrint({});
    opened = [];
    document.querySelectorAll("#card details:not([open]), .dw-print details:not([open])").forEach(function (d) { d.open = true; opened.push(d); });
  });
  W.addEventListener("afterprint", function () { opened.forEach(function (d) { d.open = false; }); opened = []; });
  function printPage(meta) { preparePrint(meta); W.print(); }

  /* ---------- analytics, same shape as the site's own share events ---------- */
  function track(method) {
    if (typeof W.gtag !== "function") return;
    var s = W.S || {};
    try { W.gtag("event", "share", { method: method, language: s.lang, rite: s.rite, view: s.view, item: s.saint || s.date }); } catch (e) {}
  }

  /* ---------- one delegated listener ---------- */
  document.addEventListener("pointerdown", function (e) {
    var b = e.target.closest && e.target.closest(".shb.igs[data-sx]");
    if (b && W.makeCard) blobFor(+b.getAttribute("data-sx")).catch(function () {}); /* start drawing early */
  }, { passive: true });
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".shb.fbs,.shb.vb,.shb.igs,.shb.pr");
    if (!t) return;
    if (t.classList.contains("fbs")) return track("facebook");
    if (t.classList.contains("vb")) return track("viber");
    var id = +t.getAttribute("data-sx"), o = CTX[id] || {};
    if (t.classList.contains("igs")) { track("instagram"); if (W.makeCard) shareInstagram(id, t); return; }
    if (t.classList.contains("pr")) { track("print"); printPage(o.print || { title: o.title, date: o.card && o.card.date, rite: o.card && o.card.rite, lang: o.lang, url: o.printUrl }); }
  });

  W.ShareExt = { LABELS: LABELS, LANGN: LANGN, utmUrl: utmUrl, utmInText: utmInText, waHref: waHref, tgHref: tgHref, fbHref: fbHref, viberHref: viberHref,
    buttons: shareExtButtons, bar: shareBarExt, caption: caption, shareInstagram: shareInstagram, preparePrint: preparePrint, print: printPage, toast: toast };
  W.LABELS_SHARE = LABELS;
  W.shareExtButtons = shareExtButtons; W.shareBarExt = shareBarExt; W.utmInText = utmInText; W.utmUrl = utmUrl;
})(window);

/* ---- One formal Share button with a menu, and a quiet Follow line (12 Dec 2026) ---- */
(function () {
  var W = window, D = document;
  var T = {
    share: { en: "Share", ml: "പങ്കിടുക", ta: "பகிருங்கள்", hi: "साझा करें", te: "పంచుకోండి", kn: "ಹಂಚಿಕೊಳ್ಳಿ", de: "Teilen", it: "Condividi", es: "Compartir", pt: "Partilhar", fr: "Partager", tl: "Ibahagi", sw: "Shiriki", pl: "Udostępnij" },
    copy: { en: "Copy link", ml: "ലിങ്ക് പകർത്തുക", ta: "இணைப்பை நகலெடுக்க", hi: "लिंक कॉपी करें", te: "లింక్ కాపీ చేయండి", kn: "ಲಿಂಕ್ ನಕಲಿಸಿ", de: "Link kopieren", it: "Copia il link", es: "Copiar enlace", pt: "Copiar ligação", fr: "Copier le lien", tl: "Kopyahin ang link", sw: "Nakili kiungo", pl: "Kopiuj link" },
    follow: { en: "Follow", ml: "പിന്തുടരുക", ta: "பின்தொடர", hi: "फ़ॉलो करें", te: "అనుసరించండి", kn: "ಅನುಸರಿಸಿ", de: "Folgen", it: "Segui", es: "Seguir", pt: "Seguir", fr: "Suivre", tl: "Sundan", sw: "Fuata", pl: "Obserwuj" }
  };
  function lg() { return (W.S && W.S.lang) || "en"; }
  function t(k) { return T[k][lg()] || T[k].en; }
  var ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
  var CSS = ".sharebar.dwm-on{display:flex;flex-direction:column;align-items:center;gap:10px;position:relative}" +
    ".shmain{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 22px;border:1px solid var(--rule,#d8cfbf);border-radius:999px;background:var(--paper,#fff);color:var(--ink,#2a2620);font:600 15px/1.2 inherit;cursor:pointer}" +
    ".shmain:focus-visible,.shmenu .shb:focus-visible{outline:2px solid var(--accent,#8a5a2b);outline-offset:2px}" +
    ".shmenu{position:absolute;top:52px;left:50%;transform:translateX(-50%);z-index:60;width:min(280px,90vw);background:var(--paper,#fff);border:1px solid var(--rule,#d8cfbf);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.15);padding:6px;display:flex;flex-direction:column}" +
    ".shmenu[hidden]{display:none}" +
    ".shmenu .shb{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;min-height:44px;padding:0 12px;border-radius:10px;color:var(--ink,#2a2620);font-size:15px;cursor:pointer}" +
    ".sharebar .shmenu .shb{background:none!important;color:var(--ink,#2a2620)!important;border:0!important;box-shadow:none!important;width:100%!important;height:auto!important;border-radius:10px!important;font:15px/1.3 system-ui,-apple-system,'Segoe UI',sans-serif!important}" + ".sharebar .shmenu .shb:hover{background:var(--bg,#f4f1ea)!important}.shmenu .shb svg{width:20px;height:20px;flex:none;color:var(--muted,#6b6357)}" +
    ".shmenu .shb svg [fill='#fff'],.shmenu .shb svg[fill='#fff']{fill:currentColor}.shmenu .shb svg [stroke='#fff']{stroke:currentColor}" +
    ".shfol{font-size:13px;color:var(--muted,#6b6357);text-align:center}.shfol a{color:inherit;text-decoration:underline}" +
    "@media print{.sharebar{display:none!important}}";
  function css() { if (D.getElementById("dwm-share-css")) return; var s = D.createElement("style"); s.id = "dwm-share-css"; s.textContent = CSS; D.head.appendChild(s); }
  function closeAll(except) {
    [].forEach.call(D.querySelectorAll(".shmenu:not([hidden])"), function (m) { if (m !== except) { m.hidden = true; var b = m.previousSibling; if (b && b.setAttribute) b.setAttribute("aria-expanded", "false"); } });
  }
  function enh(bar) {
    if (bar.getAttribute("data-dwm")) return; bar.setAttribute("data-dwm", "1"); bar.classList.add("dwm-on");
    var host = bar.parentNode;
    if (host && host.classList && host.classList.contains("hshare")) {
      [].slice.call(host.children).forEach(function (e) { if (e !== bar && e.classList && (e.classList.contains("chf") || e.classList.contains("soc"))) bar.appendChild(e); });
    }
    var items = [].slice.call(bar.children).filter(function (e) { return e.classList && e.classList.contains("shb"); });
    var follow = items.filter(function (e) { return e.classList.contains("chf") || e.classList.contains("soc"); });
    var share = items.filter(function (e) { return follow.indexOf(e) < 0; });
    if (!share.length) return;
    var btn = D.createElement("button"); btn.type = "button"; btn.className = "shmain"; btn.setAttribute("aria-haspopup", "menu"); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = ICON + "<span></span>"; btn.lastChild.textContent = t("share");
    var menu = D.createElement("div"); menu.className = "shmenu"; menu.hidden = true; menu.setAttribute("role", "menu");
    share.forEach(function (e) {
      var name = e.classList.contains("wa") ? "WhatsApp" : e.classList.contains("tg") ? "Telegram" : e.classList.contains("cp") ? t("copy") : (e.getAttribute("aria-label") || "");
      var sp = D.createElement("span"); sp.textContent = name; e.appendChild(sp); e.setAttribute("role", "menuitem"); menu.appendChild(e);
    });
    bar.insertBefore(menu, bar.firstChild); bar.insertBefore(btn, menu);
    btn.addEventListener("click", function (ev) { ev.stopPropagation(); var open = menu.hidden; closeAll(menu); menu.hidden = !open; btn.setAttribute("aria-expanded", String(open)); });
    menu.addEventListener("click", function () { setTimeout(function () { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }, 200); });
    if (follow.length) {
      var f = D.createElement("div"); f.className = "shfol"; f.appendChild(D.createTextNode(t("follow") + ": "));
      follow.forEach(function (e, i) {
        var a = D.createElement("a"); a.href = e.getAttribute("href"); a.target = "_blank"; a.rel = "noopener";
        a.textContent = e.classList.contains("chf") ? "WhatsApp" : (e.getAttribute("aria-label") || e.getAttribute("title") || "");
        if (i) f.appendChild(D.createTextNode(" · ")); f.appendChild(a); e.parentNode.removeChild(e);
      });
      bar.appendChild(f);
    }
  }
  function run() { css(); [].forEach.call(D.querySelectorAll(".sharebar:not([data-dwm])"), enh); }
  var q = 0; function soon() { if (q) return; q = setTimeout(function () { q = 0; run(); }, 30); }
  D.addEventListener("click", function () { closeAll(null); });
  D.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(null); });
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", function () { run(); new MutationObserver(soon).observe(D.body, { childList: true, subtree: true }); });
  else { run(); new MutationObserver(soon).observe(D.body, { childList: true, subtree: true }); }
})();
