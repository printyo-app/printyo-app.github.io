// Printyo phone page: pick files, send them straight to the shop PC (direct link), get a token.
// No server of ours: free public relays only introduce the phone and the PC; the files never touch them.
"use strict";

const APP_ID = "printyo-v1";
const MAX = 60 * 1024 * 1024;

const T = {
  en: {
    connecting: "Connecting to the shop…", noShop: "Can't reach the shop PC", noShopTip: "Ask the shop to open Printyo on their PC. This page keeps trying.",
    open: "Taking files now", private: "Your number stays private", deleted: "Files deleted after printing",
    title: "Send your files to print", lead: "No WhatsApp, no app. Add your files and get a token.",
    add: "Tap to add files", addMore: "Add more files", types: "PDF and photos, up to 60 MB each",
    page: "page", pagesN: "pages", ready2: "Ready to send", file: "file", filesN: "files", send: "Send to print",
    sending: "Sending your files", keep: "Keep this page open", token: "Your token", tokenTip: "Show this number at the counter",
    got: "The shop has your files.", done: "The shop has finished with your files.", again: "Send more files",
    noFiles: "Add a file first.", tooBig: "is bigger than 60 MB.", badType: "is not a PDF or photo.", tooMany: "Send 20 files or fewer at a time.",
    failed: "Sending stopped. Check your internet and try again.", lost: "The connection to the shop dropped. Try again.",
    unknown: "This QR code is not complete. Scan the QR at the counter again.", by: "Sent with Printyo",
    nearLine: "Next, pick {shop} in the menu that opens.",
    qsBanner: "You can still send by Quick Share. Pick {shop} in the list.", qsLead: "Add your files, then tap Send with Quick Share.", qsSend: "Send with Quick Share", qsInstead: "Send with Quick Share instead",
    qsFail: "Quick Share did not open. Open your file, tap Share, then Quick Share.", qsDone: "Sent by Quick Share", qsDoneTip: "When {shop} accepts, ask at the counter for your token number.",
    qsTitle: "Or send with Quick Share (no internet needed)", qs1: "Open your file and tap Share, then Quick Share.", qs2: "Pick {shop}.", qs3: "The counter will tell you your token number.",
  },
  hi: {
    connecting: "दुकान से जुड़ रहे हैं…", noShop: "दुकान का कंप्यूटर नहीं मिला", noShopTip: "दुकान से Printyo खोलने को कहें। यह पेज कोशिश करता रहेगा।",
    open: "अभी फ़ाइलें ले रहे हैं", private: "आपका नंबर निजी रहेगा", deleted: "प्रिंट के बाद फ़ाइलें मिटा दी जाती हैं",
    title: "अपनी फ़ाइलें प्रिंट के लिए भेजें", lead: "न WhatsApp, न ऐप। फ़ाइलें जोड़ें और टोकन लें।",
    add: "फ़ाइलें जोड़ने के लिए टैप करें", addMore: "और फ़ाइलें जोड़ें", types: "PDF और फ़ोटो, हर फ़ाइल 60 MB तक",
    page: "पेज", pagesN: "पेज", ready2: "भेजने के लिए तैयार", file: "फ़ाइल", filesN: "फ़ाइलें", send: "प्रिंट के लिए भेजें",
    sending: "फ़ाइलें भेजी जा रही हैं", keep: "यह पेज खुला रखें", token: "आपका टोकन", tokenTip: "काउंटर पर यह नंबर दिखाएँ",
    got: "दुकान को आपकी फ़ाइलें मिल गईं।", done: "दुकान ने आपकी फ़ाइलों का काम पूरा कर दिया।", again: "और फ़ाइलें भेजें",
    noFiles: "पहले एक फ़ाइल जोड़ें।", tooBig: "60 MB से बड़ी है।", badType: "PDF या फ़ोटो नहीं है।", tooMany: "एक बार में 20 या कम फ़ाइलें भेजें।",
    failed: "भेजना रुक गया। इंटरनेट देखें और फिर कोशिश करें।", lost: "दुकान से कनेक्शन टूट गया। फिर कोशिश करें।",
    unknown: "यह QR कोड अधूरा है। काउंटर का QR फिर से स्कैन करें।", by: "Printyo से भेजा गया",
    nearLine: "अब खुलने वाले मेनू में {shop} चुनें।",
    qsBanner: "आप Quick Share से भेज सकते हैं। सूची में {shop} चुनें।", qsLead: "फ़ाइलें जोड़ें, फिर Quick Share से भेजें दबाएँ।", qsSend: "Quick Share से भेजें", qsInstead: "इसकी जगह Quick Share से भेजें",
    qsFail: "Quick Share नहीं खुला। फ़ाइल खोलें, Share दबाएँ, फिर Quick Share।", qsDone: "Quick Share से भेजा गया", qsDoneTip: "{shop} के स्वीकार करने पर काउंटर से अपना टोकन नंबर पूछें।",
    qsTitle: "या Quick Share से भेजें (इंटरनेट नहीं चाहिए)", qs1: "अपनी फ़ाइल खोलें, Share दबाएँ, फिर Quick Share।", qs2: "{shop} चुनें।", qs3: "काउंटर पर आपको टोकन नंबर बताया जाएगा।",
  },
  te: {
    connecting: "షాప్‌కు కనెక్ట్ అవుతోంది…", noShop: "షాప్ కంప్యూటర్ దొరకలేదు", noShopTip: "షాప్‌లో Printyo తెరవమని అడగండి. ఈ పేజీ ప్రయత్నిస్తూనే ఉంటుంది.",
    open: "ఇప్పుడు ఫైళ్లు తీసుకుంటున్నారు", private: "మీ నంబర్ ప్రైవేట్‌గా ఉంటుంది", deleted: "ప్రింట్ అయ్యాక ఫైళ్లు తొలగిస్తాం",
    title: "మీ ఫైళ్లను ప్రింట్‌కు పంపండి", lead: "WhatsApp అక్కర్లేదు, యాప్ అక్కర్లేదు. ఫైళ్లు జోడించి టోకెన్ తీసుకోండి.",
    add: "ఫైళ్లు జోడించడానికి నొక్కండి", addMore: "ఇంకా ఫైళ్లు జోడించండి", types: "PDF మరియు ఫోటోలు, ఒక్కోటి 60 MB వరకు",
    page: "పేజీ", pagesN: "పేజీలు", ready2: "పంపడానికి సిద్ధం", file: "ఫైల్", filesN: "ఫైళ్లు", send: "ప్రింట్‌కు పంపండి",
    sending: "ఫైళ్లు పంపుతున్నాం", keep: "ఈ పేజీని తెరిచే ఉంచండి", token: "మీ టోకెన్", tokenTip: "కౌంటర్ వద్ద ఈ నంబర్ చూపించండి",
    got: "షాప్‌కు మీ ఫైళ్లు అందాయి.", done: "షాప్ మీ ఫైళ్ల పని పూర్తి చేసింది.", again: "ఇంకా ఫైళ్లు పంపండి",
    noFiles: "ముందు ఒక ఫైల్ జోడించండి.", tooBig: "60 MB కంటే పెద్దది.", badType: "PDF లేదా ఫోటో కాదు.", tooMany: "ఒకసారి 20 లేదా తక్కువ ఫైళ్లు పంపండి.",
    failed: "పంపడం ఆగిపోయింది. ఇంటర్నెట్ చూసి మళ్లీ ప్రయత్నించండి.", lost: "షాప్‌తో కనెక్షన్ తెగిపోయింది. మళ్లీ ప్రయత్నించండి.",
    unknown: "ఈ QR కోడ్ పూర్తిగా లేదు. కౌంటర్ QR మళ్లీ స్కాన్ చేయండి.", by: "Printyo ద్వారా పంపారు",
    nearLine: "తెరుచుకునే మెనూలో {shop} ఎంచుకోండి.",
    qsBanner: "మీరు Quick Share తో పంపవచ్చు. జాబితాలో {shop} ఎంచుకోండి.", qsLead: "ఫైళ్లు జోడించి, Quick Share తో పంపండి నొక్కండి.", qsSend: "Quick Share తో పంపండి", qsInstead: "బదులుగా Quick Share తో పంపండి",
    qsFail: "Quick Share తెరుచుకోలేదు. ఫైల్ తెరిచి Share, తర్వాత Quick Share నొక్కండి.", qsDone: "Quick Share తో పంపారు", qsDoneTip: "{shop} అంగీకరించాక, కౌంటర్‌లో మీ టోకెన్ నంబర్ అడగండి.",
    qsTitle: "లేదా Quick Share తో పంపండి (ఇంటర్నెట్ అక్కర్లేదు)", qs1: "మీ ఫైల్ తెరిచి Share, తర్వాత Quick Share నొక్కండి.", qs2: "{shop} ఎంచుకోండి.", qs3: "కౌంటర్‌లో మీ టోకెన్ నంబర్ చెబుతారు.",
  },
};

const ICON = {
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

const roomId = (new URLSearchParams(location.search).get("s") || "").toLowerCase();
const app = document.getElementById("app");
const nav = (navigator.language || "").toLowerCase();
let lang = localStorage.getItem("py-lang") || (nav.startsWith("hi") ? "hi" : nav.startsWith("te") ? "te" : "en");
const t = (k) => (T[lang] && T[lang][k]) || T.en[k];

let room = null, actions = null;
let shopPeer = null, shopName = String(new URLSearchParams(location.search).get("n") || "").slice(0, 60);
const android = /Android/i.test(navigator.userAgent);
let files = [];
let error = "";
let current = null; // {job, token, status}
let sending = false;
let started = Date.now();

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v; // only our own icons
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  return el;
}
const size = (b) => (b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB");
const isImg = (f) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name);
const isPdf = (f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name);

async function pdfPages(file) {
  try {
    const buf = await file.slice(0, Math.min(file.size, 40 * 1024 * 1024)).arrayBuffer();
    const s = new TextDecoder("latin1").decode(new Uint8Array(buf));
    let best = 0;
    for (const m of s.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)/g)) best = Math.max(best, +m[1]);
    for (const m of s.matchAll(/\/Count\s+(\d+)[^>]*?\/Type\s*\/Pages\b/g)) best = Math.max(best, +m[1]);
    if (!best) best = (s.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
    return best > 0 && best < 5000 ? best : 0;
  } catch (_) { return 0; }
}

/* ---------- the direct link ---------- */
function connect() {
  room = window.PrintyoP2P.joinRoom({ appId: APP_ID }, roomId);
  actions = {
    hello: room.makeAction("hello"),
    file: room.makeAction("file"),
    finish: room.makeAction("finish", { kind: "request" }),
    status: room.makeAction("status"),
  };
  actions.hello.onMessage((d, { peerId }) => {
    if (!d || d.role !== "shop") return;
    const first = !shopPeer;
    shopPeer = peerId;
    shopName = String(d.name || "").slice(0, 60);
    document.title = `${shopName} · Printyo`;
    if (first && !sending) render();
  });
  actions.status.onMessage((d) => {
    if (current && d && d.job === current.job) {
      current.status = d.status;
      sessionStorage.setItem("py-cur-" + roomId, JSON.stringify(current));
      renderToken();
    }
  });
  room.onPeerLeave(({ peerId }) => {
    if (peerId === shopPeer) { shopPeer = null; started = Date.now() - 15000; if (!sending && !current) render(); }
  });
  setInterval(() => { if (!current && !sending && mode() !== lastMode) render(); }, 1000);
}

async function addFiles(list) {
  error = "";
  for (const file of list) {
    if (files.length >= 20) { error = t("tooMany"); break; }
    if (!isPdf(file) && !isImg(file)) { error = `${file.name} ${t("badType")}`; continue; }
    if (file.size > MAX) { error = `${file.name} ${t("tooBig")}`; continue; }
    const f = { file, name: file.name, size: file.size, type: file.type || (isPdf(file) ? "application/pdf" : "image/jpeg"), pages: isImg(file) ? 1 : 0, url: null };
    if (isImg(file) && !/heic|heif/i.test(file.name + file.type)) f.url = URL.createObjectURL(file);
    files.push(f);
    if (isPdf(file)) pdfPages(file).then((n) => { f.pages = n; if (!sending && !current) render(); });
  }
  render();
}

/* ---------- views ---------- */
function header() {
  const name = shopName || "Printyo";
  return h("header", { class: "top" },
    shopName ? h("div", { class: "shop-letter", "aria-hidden": "true" }, name.trim().charAt(0).toUpperCase()) : h("img", { class: "shop-logo", src: "logo.svg", alt: "" }),
    h("div", { class: "grow" }, h("p", { class: "shop-name" }, name)),
    h("div", { class: "lang", role: "group", "aria-label": "Language" },
      [["en", "EN"], ["hi", "हि"], ["te", "తె"]].map(([k, l]) => h("button", { type: "button", "aria-pressed": String(lang === k), lang: k, onclick: () => { lang = k; localStorage.setItem("py-lang", k); document.documentElement.lang = k === "en" ? "en-IN" : k; current ? renderToken() : render(); } }, l))));
}

function trust() {
  return h("div", { class: "pills" },
    h("span", { class: "pill open" }, h("span", { class: "dot" }), t("open")),
    h("span", { class: "pill" }, h("span", { html: ICON.lock, class: "ic" }), t("private")),
    h("span", { class: "pill" }, h("span", { html: ICON.check, class: "ic" }), t("deleted")));
}

function dropBox(small) {
  const input = h("input", { type: "file", multiple: true, accept: "application/pdf,.pdf,image/*", "aria-label": small ? t("addMore") : t("add"), onchange: (e) => { addFiles([...e.target.files]); e.target.value = ""; } });
  return h("label", { class: "drop" + (small ? " small" : "") },
    h("span", { class: "ico", html: ICON.up, "aria-hidden": "true" }),
    small ? h("b", {}, t("addMore")) : [h("b", {}, t("add")), h("span", {}, t("types")), h("div", { class: "types", "aria-hidden": "true" }, ["PDF", "JPG", "PNG"].map((x) => h("i", {}, x)))],
    input);
}

function fileCard(f) {
  const img = isImg(f);
  const pagesText = !img && f.pages ? `${f.pages} ${f.pages === 1 ? t("page") : t("pagesN")}` : "";
  return h("article", { class: "file" },
    h("div", { class: "file-head" },
      f.url ? h("img", { class: "thumb", src: f.url, alt: "" }) : h("div", { class: "thumb", "aria-hidden": "true" }, img ? "IMG" : "PDF"),
      h("div", {}, h("p", { class: "fname" }, f.name), h("p", { class: "fmeta" }, [size(f.size), pagesText].filter(Boolean).join(" · "))),
      h("button", { class: "x", type: "button", "aria-label": `Remove ${f.name}`, html: ICON.trash, onclick: () => { if (f.url) URL.revokeObjectURL(f.url); files = files.filter((x) => x !== f); render(); } })));
}

function foot() { return h("p", { class: "foot" }, h("img", { src: "logo.svg", alt: "" }), " ", t("by")); }

function canQS() {
  try { return android && !!navigator.canShare && navigator.canShare({ files: [new File(["x"], "a.pdf", { type: "application/pdf" })] }); }
  catch (_) { return false; }
}

let lastMode = "";
function mode() {
  if (shopPeer) return "direct";
  if (Date.now() - started < 15000) return "wait";
  return canQS() ? "nearby" : "none";
}

function render() {
  if (current) return renderToken();
  const m = mode();
  lastMode = m;
  app.replaceChildren(header());
  if (m === "wait") app.append(h("div", { class: "pills" }, h("span", { class: "pill" }, h("span", { class: "spin sm" }), t("connecting"))));
  else if (m === "none") app.append(h("div", { class: "qs-tip" }, h("b", {}, t("noShop")), h("p", { class: "m0" }, t("noShopTip"))));
  else app.append(trust());
  if (!files.length) app.append(h("h1", {}, t("title")), h("p", { class: "lead" }, t("lead")));
  if (error) app.append(h("p", { class: "msg err", role: "alert" }, error));
  if (!files.length) app.append(dropBox(false));
  else {
    app.append(h("div", { class: "files" }, files.map(fileCard)), dropBox(true));
    const n = files.length;
    const btn = m === "wait"
      ? h("button", { class: "btn", type: "button", disabled: true }, h("span", { class: "spin sm light" }), t("connecting"))
      : h("button", { class: "btn", type: "button", disabled: m === "none", onclick: m === "nearby" ? sendNearby : send }, t("send"), h("span", { class: "ic", html: ICON.send }));
    app.append(h("div", { class: "bar" }, h("div", { class: "bar-in" },
      m === "nearby" ? h("p", { class: "qs-line" }, t("nearLine").replace("{shop}", shopName || "the shop")) : null,
      h("div", { class: "total" }, h("small", {}, t("ready2")), h("b", {}, `${n} ${n === 1 ? t("file") : t("filesN")}`)),
      btn)));
  }
  app.append(foot());
}

/* Backup path for Android when the direct link can't reach the shop: the phone's share menu sends the
   files nearby. The phone picks the token and writes it into each file name ("P734 name.pdf"); the shop
   app reads it back, so both show the same number, and the customer sees the normal token screen. */
async function sendNearby() {
  error = "";
  if (!files.length) { error = t("noFiles"); return render(); }
  const token = 500 + (crypto.getRandomValues(new Uint16Array(1))[0] % 500);
  try {
    await navigator.share({ files: files.map((f) => new File([f.file], `P${token} ${f.name}`, { type: f.type })) });
  } catch (e) {
    if (e && e.name === "AbortError") return; // they closed the menu
    error = t("failed");
    return render();
  }
  files.forEach((f) => f.url && URL.revokeObjectURL(f.url));
  files = [];
  current = { job: "n" + token, token, status: "received", fresh: true };
  sessionStorage.setItem("py-cur-" + roomId, JSON.stringify({ ...current, fresh: false }));
  renderToken();
}

function sendingView(pct) {
  const C = 2 * Math.PI * 60;
  app.replaceChildren(header(), h("section", { class: "center" },
    h("div", { class: "ring", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(Math.round(pct)),
      html: `<svg viewBox="0 0 140 140"><circle class="tr" cx="70" cy="70" r="60"/><circle class="fl" cx="70" cy="70" r="60" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}"/></svg><b>${Math.round(pct)}%</b>` }),
    h("h1", {}, t("sending")), h("p", { class: "lead" }, t("keep"))));
}

async function send() {
  error = "";
  if (!files.length) { error = t("noFiles"); return render(); }
  if (!shopPeer) return render();
  sending = true;
  const job = Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => b.toString(16).padStart(2, "0")).join("");
  const total = files.reduce((s, f) => s + f.size, 0) || 1;
  let done = 0;
  sendingView(0);
  try {
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      if (!shopPeer) throw new Error(t("lost"));
      await actions.file.send(f.file, {
        target: shopPeer,
        metadata: { job, n: i, count: files.length, name: f.name, type: f.type, size: f.size, pages: f.pages || 0 },
        onProgress: (p) => sendingView(((done + f.size * p) / total) * 100),
      });
      done += f.size;
    }
    const res = await actions.finish.request({ job, count: files.length }, { target: shopPeer, timeoutMs: 60000 });
    if (!res || !res.token) throw new Error(res && res.error ? res.error : t("failed"));
    current = { job, token: res.token, status: "received", fresh: true };
    sessionStorage.setItem("py-cur-" + roomId, JSON.stringify({ ...current, fresh: false }));
    files.forEach((f) => f.url && URL.revokeObjectURL(f.url));
    files = [];
    sending = false;
    renderToken();
  } catch (e) {
    sending = false;
    error = (e && e.message) || t("failed");
    render();
  }
}

function renderToken() {
  const c = current;
  const fin = c.status === "done";
  const tokenEl = h("p", { class: "token", "aria-label": `${t("token")} ${c.token}` }, c.fresh ? "0" : c.token);
  app.replaceChildren(header(),
    h("section", { class: "token-card" },
      h("p", { class: "token-label" }, t("token")),
      tokenEl,
      h("p", { class: "token-tip" }, t("tokenTip")),
      h("p", { class: "state on", role: "status" }, h("span", { class: "dot" }), fin ? t("done") : t("got"))),
    h("div", { class: "row-btns mid" },
      h("button", { class: "ghost", type: "button", onclick: () => { current = null; sessionStorage.removeItem("py-cur-" + roomId); render(); } }, t("again"))),
    foot());
  if (c.fresh) { c.fresh = false; countUp(tokenEl, c.token); }
}

function countUp(el, to) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || to < 2) { el.textContent = to; return; }
  const start = performance.now(), dur = 700;
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * to);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

(function boot() {
  document.documentElement.lang = lang === "en" ? "en-IN" : lang;
  if (!/^[a-z0-9]{6,24}$/.test(roomId)) { app.replaceChildren(header(), h("p", { class: "msg err" }, t("unknown"))); return; }
  try { const saved = JSON.parse(sessionStorage.getItem("py-cur-" + roomId) || "null"); if (saved && saved.job) current = saved; } catch (_) {}
  connect();
  render();
})();
