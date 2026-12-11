/* =========================================================
   LOGIQUE DU PORTAIL
   1. Langue FR/EN   2. Jeu « Devinez le proverbe »
   3. Cartes des proverbes   4. Tableau des résultats
   5. Audio / vidéo   6. Diaporama   7. Journal des prompts
   Les données viennent de js/data.js (PROVERBES, OUTILS, RESULTATS).
   ========================================================= */

/* Petit outil : écrire un texte dans les deux langues */
function t(fr, en, ar) {
  // arabe : texte donné, sinon dictionnaire AR (js/ar.js), sinon anglais
  if (ar === undefined) ar = (typeof AR !== "undefined" && AR[en] !== undefined) ? AR[en] : (console.warn("AR?", en), en);
  return `<span class="t-fr">${fr}</span><span class="t-en">${en}</span><span class="t-ar">${ar}</span>`;
}
function $(sel) { return document.querySelector(sel); }

/* Mémoire du navigateur, protégée (elle peut être indisponible) */
const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* rien */ } }
};

/* ---------- 1. Langue ---------- */
function setLang(lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-set-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.setLang === lang));
  store.set("amtal-lang", lang);
  // Podcast et vidéo : on recharge la version dans la langue choisie
  document.querySelectorAll(".media[data-src-en][data-ready]").forEach(box => {
    box.removeAttribute("data-ready"); box.innerHTML = "";
    setupMedia(box.parentElement);
  });
}
document.querySelectorAll("[data-set-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.setLang)));
setLang(store.get("amtal-lang", "en"));

/* ---------- 2. Jeu ---------- */
const game = { order: [], i: 0, score: 0 };

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function startGame() {
  game.order = shuffle(PROVERBES);
  game.i = 0; game.score = 0;
  showRound();
}

function showRound() {
  const box = $("#game");
  if (game.i >= game.order.length) return showFinal();
  const p = game.order[game.i];
  // 3 mauvaises réponses au hasard + la bonne
  const wrong = shuffle(PROVERBES.filter(x => x.id !== p.id)).slice(0, 3);
  const options = shuffle([p, ...wrong]);

  box.innerHTML = `
    <div class="game-stage">
      <div class="game-top">
        <span>${t("Image", "Picture")} ${game.i + 1} / ${game.order.length}</span>
        <span class="score-pill">${t("Score", "Score")} : ${game.score}</span>
      </div>
      <img src="${p.image}" alt="Illustration littérale à deviner / Literal picture to guess">
    </div>
    <div>
      <p style="margin-top:0"><b>${t("Quel proverbe cette image prend-elle au pied de la lettre ?", "Which proverb does this picture take literally?")}</b></p>
      <div class="options">
        ${options.map(o => `
          <button class="opt" data-id="${o.id}">
            <span class="ar" lang="ar">${o.darija}</span>
            <small>${o.translit}</small>
          </button>`).join("")}
      </div>
      <div id="reveal"></div>
    </div>`;

  box.querySelectorAll(".opt").forEach(btn => btn.addEventListener("click", () => answer(btn, p)));
}

function answer(btn, p) {
  const ok = Number(btn.dataset.id) === p.id;
  if (ok) game.score++;
  document.querySelectorAll(".opt").forEach(b => {
    b.disabled = true;
    if (Number(b.dataset.id) === p.id) b.classList.add("good");
  });
  if (!ok) btn.classList.add("bad");

  const last = game.i === game.order.length - 1;
  $("#reveal").innerHTML = `
    <div class="reveal">
      <p class="verdict">${ok ? t("Bravo !", "Well done!") : t("Pas tout à fait…", "Not quite…")}</p>
      <p><b>${t("Mot à mot", "Word for word")} :</b> ${t(p.litteral.fr, p.litteral.en)}</p>
      <p><b>${t("Vrai sens", "Real meaning")} :</b> ${t(p.sens.fr, p.sens.en)}</p>
      <p><b>${t("En anglais", "In English")} :</b> <i>${p.equivalent.en}</i></p>
      <button class="btn small" id="next-round" style="margin-top:.6rem">${last ? t("Voir mon score", "See my score") : t("Image suivante", "Next picture")} →</button>
    </div>`;
  $("#next-round").addEventListener("click", () => { game.i++; showRound(); });
  $("#next-round").focus();
}

function showFinal() {
  const n = game.order.length, s = game.score;
  const msg = s >= 8 ? t("Vous parlez darija mieux qu'une machine !", "You speak Darija better than a machine!")
            : s >= 5 ? t("Pas mal ! Le sens caché, ce n'est pas facile.", "Not bad! Hidden meanings are tricky.")
            : t("Les proverbes sont un vrai défi… même pour l'IA.", "Proverbs are a real challenge… even for AI.");
  $("#game").innerHTML = `
    <div class="game-stage final" style="grid-column:1/-1">
      <div class="big">${s} / ${n}</div>
      <p style="font-size:1.2rem">${msg}</p>
      <div class="btn-row" style="justify-content:center">
        <button class="btn" id="replay">${t("Rejouer", "Play again")}</button>
        <a class="btn ghost" href="#proverbes">${t("Voir les 10 proverbes", "See the 10 proverbs")}</a>
      </div>
    </div>`;
  $("#replay").addEventListener("click", startGame);
}

/* ---------- 3. Cartes ---------- */
const LABEL_CORR = {
  exacte: t("exact", "exact"),
  proche: t("proche", "close"),
  partielle: t("partiel", "partial")
};

function renderCards(filter) {
  const list = PROVERBES.filter(p => filter === "all" || p.correspondance === filter);
  $("#cards").innerHTML = list.map(p => {
    const n = String(p.id).padStart(2, "0");
    return `
    <article class="card">
      <img src="${p.image}" alt="${p.litteral.fr}" loading="lazy">
      <div class="card-body">
        <span class="num">${t("PROVERBE", "PROVERB")} ${n}</span>
        <p class="ar" lang="ar" style="margin:0">${p.darija}</p>
        <p class="translit" style="margin:0">${p.translit}</p>
        <div class="row"><b>${t("Mot à mot", "Word for word")}</b>${t(p.litteral.fr, p.litteral.en)}</div>
        <div class="row"><b>${t("Vrai sens", "Real meaning")}</b>${t(p.sens.fr, p.sens.en)}</div>
        <div class="row equiv"><b>${t("Équivalent anglais", "English equivalent")} <span class="badge ${p.correspondance}">${LABEL_CORR[p.correspondance]}</span></b><i>${p.equivalent.en}</i><br><small>${t("En français : " + p.equivalent.fr, "In French: " + p.equivalent.fr, "بالفرنسية: " + p.equivalent.fr)}</small></div>
        <div class="audios">
          <div class="media" data-type="audio" data-src="audio/p${n}-darija.mp3" data-label="${encodeURIComponent(t("Écouter en darija", "Listen in Darija"))}"></div>
          <div class="media" data-type="audio" data-src="audio/p${n}-anglais.mp3" data-label="${encodeURIComponent(t("Écouter en anglais", "Listen in English"))}"></div>
        </div>
      </div>
    </article>`;
  }).join("");
  setupMedia($("#cards"));
}

document.querySelectorAll("[data-filter]").forEach(chip => chip.addEventListener("click", () => {
  document.querySelectorAll("[data-filter]").forEach(c => c.setAttribute("aria-pressed", c === chip));
  renderCards(chip.dataset.filter);
}));

/* ---------- 4. Résultats ---------- */
// Les résultats saisis dans la page sont gardés dans le navigateur ;
// ceux de data.js (RESULTATS) servent de point de départ.
let results = Object.assign({}, RESULTATS, store.get("amtal-results", {}));
const VERDICT = {
  sens: t("Sens ✓", "Meaning ✓"),
  partiel: t("Partiel ~", "Partial ~"),
  litteral: t("Littéral ✗", "Literal ✗")
};
let current = null; // case en cours de modification

function key(pid, tool) { return pid + "|" + tool; }
// Nom de l'outil dans la langue choisie
function toolName(o) { return o === "Google Traduction" ? t("Google Traduction", "Google Translate") : o; }

function renderResults() {
  $("#results-table").innerHTML = `
    <thead><tr><th>${t("Proverbe", "Proverb")}</th>${OUTILS.map(o => `<th>${toolName(o)}</th>`).join("")}</tr></thead>
    <tbody>${PROVERBES.map(p => `
      <tr>
        <td><span class="ar" lang="ar">${p.darija}</span></td>
        ${OUTILS.map(o => {
          const r = results[key(p.id, o)];
          const v = r && r.verdict;
          return `<td><button class="cell-btn ${v || ""}" data-pid="${p.id}" data-tool="${o}" title="${r && r.texte ? r.texte.replace(/"/g, "&quot;") : ""}">${v ? VERDICT[v] : t("à tester", "to test")}</button></td>`;
        }).join("")}
      </tr>`).join("")}
    </tbody>`;
  document.querySelectorAll(".cell-btn").forEach(b => b.addEventListener("click", () => openCell(b)));
  renderBars();
}

function barsHTML() {
  let anyMissing = false;
  const html = OUTILS.map(o => {
    const c = { sens: 0, partiel: 0, litteral: 0 }; let done = 0;
    PROVERBES.forEach(p => { const r = results[key(p.id, o)]; if (r && r.verdict) { c[r.verdict]++; done++; } else anyMissing = true; });
    const pc = x => done ? (100 * x / done) : 0;
    return `<div class="bar-row">
      <b>${toolName(o)}</b>
      <div class="bar" role="img" aria-label="${o}: ${c.sens} sens, ${c.partiel} partiel, ${c.litteral} littéral">
        <span class="s" style="width:${pc(c.sens)}%"></span><span class="p" style="width:${pc(c.partiel)}%"></span><span class="l" style="width:${pc(c.litteral)}%"></span>
      </div>
      <span>${c.sens}/${done || 0}</span>
    </div>`;
  }).join("");
  const legend = `<div class="legend3" style="grid-auto-flow:column;justify-content:start;gap:1.2rem">
      <span><i class="dot" style="background:var(--green)"></i>${t("Sens trouvé", "Meaning found")}</span>
      <span><i class="dot" style="background:var(--saffron)"></i>${t("Partiel", "Partial")}</span>
      <span><i class="dot" style="background:var(--terra)"></i>${t("Littéral", "Literal")}</span></div>`;
  return { html: html + legend, anyMissing };
}

function renderBars() {
  const b = barsHTML();
  $("#bars").innerHTML = b.html;
  $("#slide-bars").innerHTML = b.html;
  $("#empty-note").hidden = !b.anyMissing;
}

function openCell(btn) {
  const p = PROVERBES.find(x => x.id === Number(btn.dataset.pid));
  current = key(p.id, btn.dataset.tool);
  $("#dlg-title").innerHTML = toolName(btn.dataset.tool);
  $("#dlg-darija").textContent = p.darija;
  $("#dlg-text").value = (results[current] && results[current].texte) || "";
  $("#cell-dialog").showModal();
}

$("#cell-dialog").addEventListener("close", () => {
  const v = $("#cell-dialog").returnValue;
  if (current && ["sens", "partiel", "litteral"].includes(v)) {
    results[current] = { verdict: v, texte: $("#dlg-text").value.trim() };
    store.set("amtal-results", results);
    renderResults();
  }
  current = null;
});

/* Petite fenêtre de message (remplace alert/confirm, bloqués dans certains navigateurs) */
function message(title, text, code, buttons) {
  $("#msg-title").innerHTML = title;
  $("#msg-text").innerHTML = text;
  $("#msg-code").hidden = !code;
  $("#msg-code").value = code || "";
  $("#msg-btns").innerHTML = "";
  buttons.forEach(b => {
    const el = document.createElement("button");
    el.type = "button"; el.className = "btn small" + (b.ghost ? " ghost" : "");
    el.innerHTML = b.label;
    el.addEventListener("click", () => { if (b.action) b.action(el); if (!b.keep) $("#msg-dialog").close(); });
    $("#msg-btns").appendChild(el);
  });
  $("#msg-dialog").showModal();
}

$("#export-btn").addEventListener("click", () => {
  const code = "const RESULTATS = " + JSON.stringify(results, null, 2) + ";";
  message(t("Exporter les résultats", "Export results"),
    t("Copiez ce texte et collez-le dans <code>js/data.js</code>, à la place de la ligne <code>const RESULTATS = {};</code>",
      "Copy this text and paste it into <code>js/data.js</code>, replacing the line <code>const RESULTATS = {};</code>"),
    code,
    [{ label: t("Copier", "Copy"), keep: true, action: async el => {
        try { await navigator.clipboard.writeText(code); el.innerHTML = t("Copié ✓", "Copied ✓"); }
        catch (e) { $("#msg-code").select(); el.innerHTML = t("Sélectionné : Ctrl+C", "Selected: Ctrl+C"); } } },
     { label: t("Fermer", "Close"), ghost: true }]);
});
$("#reset-btn").addEventListener("click", () => {
  message(t("Effacer les saisies ?", "Clear entries?"),
    t("Les résultats saisis dans ce navigateur seront effacés.", "The results entered in this browser will be deleted."), "",
    [{ label: t("Oui, effacer", "Yes, clear"), action: () => { results = Object.assign({}, RESULTATS); store.set("amtal-results", {}); renderResults(); } },
     { label: t("Annuler", "Cancel"), ghost: true }]);
});

/* Si le PDF n'est pas disponible (ex. aperçu en ligne), on cache les boutons */
fetch("docs/dictionnaire-proverbes.pdf", { method: "HEAD" })
  .then(r => { if (!r.ok) $("#pdf-links").hidden = true; })
  .catch(() => { /* fichier local : on laisse les boutons */ });

/* ---------- 5. Audio et vidéo ---------- */
// Si le fichier existe, on affiche le lecteur ; sinon, un cadre « à générer ».
function setupMedia(root) {
  root.querySelectorAll(".media:not([data-ready])").forEach(box => {
    box.dataset.ready = "1";
    const lang = document.documentElement.dataset.lang;
    const type = box.dataset.type, src = box.dataset["src" + (lang === "fr" ? "Fr" : lang === "ar" ? "Ar" : "En")] || box.dataset.src;
    const label = box.dataset.label ? decodeURIComponent(box.dataset.label) : "";
    const el = document.createElement(type);
    el.controls = true; el.preload = "metadata"; el.src = src;
    if (type === "video") el.poster = src.replace(/\.mp4$/, ".jpg");
    if (label) box.innerHTML = `<span class="lbl">${label}</span>`;
    box.appendChild(el);
    el.addEventListener("error", () => {
      box.innerHTML = (label ? `<span class="lbl">${label}</span>` : "") +
        `<div class="placeholder ${type === "video" ? "big" : ""}"><span aria-hidden="true">${type === "video" ? "🎬" : "🎙️"}</span><span>${t("Fichier à générer", "File to be generated")} · <code>${src}</code></span></div>`;
    });
  });
}

/* ---------- 6. Diaporama ---------- */
const slides = [...document.querySelectorAll(".slide")];
let s = 0;
$("#dots").innerHTML = slides.map(() => "<i></i>").join("");
function showSlide(n) {
  s = (n + slides.length) % slides.length;
  slides.forEach((el, i) => el.classList.toggle("on", i === s));
  document.querySelectorAll("#dots i").forEach((d, i) => d.classList.toggle("on", i === s));
}
$("#prev").addEventListener("click", () => showSlide(s - 1));
$("#next").addEventListener("click", () => showSlide(s + 1));
$("#deck").addEventListener("keydown", e => {
  if (e.key === "ArrowRight") showSlide(s + 1);
  if (e.key === "ArrowLeft") showSlide(s - 1);
});

/* ---------- Lecteur du PDF (pages en images) ---------- */
const PDF_PAGES = 7;
let pdfPage = 1;
function showPdfPage(n) {
  pdfPage = ((n - 1 + PDF_PAGES) % PDF_PAGES) + 1;
  $("#pdf-page").src = `docs/pages/page-${pdfPage}.png`;
  $("#pdf-count").textContent = `${pdfPage} / ${PDF_PAGES}`;
}
$("#pdf-prev").addEventListener("click", () => showPdfPage(pdfPage - 1));
$("#pdf-next").addEventListener("click", () => showPdfPage(pdfPage + 1));

/* ---------- 7. Journal des prompts ---------- */
const PROMPTS = [
  { titre: t("Test de traduction (le même pour chaque outil)", "Translation test (the same for every tool)"),
    en: `Translate into English: الجمل ما كيشوفش حدبتو`,
    fr: `Translate into English: الجمل ما كيشوفش حدبتو` },
  { titre: t("Texte : fiches des proverbes", "Text: proverb sheets"),
    en: `Role: You are a linguist specialised in Moroccan Darija and in translation into English.
Context: I am preparing a university mini-portal about how AI translates Moroccan proverbs.
Task: For each of the 10 proverbs below, give: the word-for-word translation in English and French, the real meaning, and the closest English proverb.
Format: a 5-column table.
Style / constraint: short sentences, B1 level; if no equivalent exists, write "no exact equivalent".`,
    fr: `Rôle : Tu es un linguiste spécialiste de la darija marocaine et de la traduction vers l'anglais.
Contexte : Je prépare un mini-portail universitaire sur la traduction des proverbes marocains par l'IA.
Tâche : Pour chacun des 10 proverbes ci-dessous, donne : la traduction mot à mot en anglais et en français, le sens réel, et le proverbe anglais le plus proche.
Format : un tableau à 5 colonnes.
Style / contrainte : phrases courtes, niveau B1 ; si aucun équivalent n'existe, écris « aucun équivalent exact ».` },
  { titre: t("Images : illustrations littérales", "Images: literal illustrations"),
    en: `Role: You are a children's book illustrator.
Context: A university web page shows how a machine "imagines" Moroccan proverbs when it only understands the words.
Task: Draw the LITERAL scene of this proverb: "The camel doesn't see its own hump" — a camel with a huge hump pointing at the small hump of another camel.
Format: 4:3 landscape, flat vector style, thick dark outlines, warm Moroccan colours (sand, terracotta, blue, green).
Constraints: no text in the picture, friendly and funny, no real people.`,
    fr: `Rôle : Tu es illustrateur de livres pour enfants.
Contexte : Une page web universitaire montre comment une machine « imagine » les proverbes marocains quand elle ne comprend que les mots.
Tâche : Dessine la scène LITTÉRALE de ce proverbe : « Le chameau ne voit pas sa propre bosse » — un chameau à la bosse énorme qui montre la petite bosse d'un autre chameau.
Format : paysage 4:3, style vectoriel plat, contours sombres épais, couleurs chaudes du Maroc (sable, terre cuite, bleu, vert).
Contraintes : pas de texte dans l'image, ton drôle et amical, pas de personnes réelles.` },
  { titre: t("Son : voix des proverbes et podcast", "Audio: proverb voices and podcast"),
    en: `Tool: Piper neural text-to-speech (open models).
Darija voice: female Arabic voice (ar_JO), slow pace.
English voice: female British voice (en_GB), normal pace.
Podcast: a 3-minute dialogue between two voices (one female, one male), in English and in French, written from the real test results.`,
    fr: `Outil : synthèse vocale neuronale Piper (modèles libres).
Voix darija : voix arabe féminine (ar_JO), débit lent.
Voix anglaise : voix britannique féminine (en_GB), débit normal.
Podcast : dialogue de 3 minutes entre deux voix (une féminine, une masculine), en anglais et en français, écrit à partir des résultats réels du test.` },
  { titre: t("Vidéo : « Le minaret et le barbier »", "Video: \"The minaret and the barber\""),
    en: `Style: 2D picture-book, a Moroccan village square at sunset.
Scene 1: the barber cuts hair at the foot of the old minaret.
Scene 2: the minaret collapses in a cloud of dust; nobody is hurt.
Scene 3: the whole village points at the surprised barber, scissors in hand.
Scene 4: final card with the proverb in Darija, its translation and its meaning.
Constraints: gentle humour, no violence, subtitles, synthetic narration (English version and French version).`,
    fr: `Style : livre illustré en 2D, place d'un village marocain au coucher du soleil.
Scène 1 : le barbier coupe les cheveux au pied du vieux minaret.
Scène 2 : le minaret s'effondre dans un nuage de poussière ; personne n'est blessé.
Scène 3 : tout le village montre du doigt le barbier, surpris, ses ciseaux à la main.
Scène 4 : carte finale avec le proverbe en darija, sa traduction et son sens.
Contraintes : humour doux, pas de violence, sous-titres, narration de synthèse (version anglaise et version française).` },
  { titre: t("Page web : ce portail", "Web page: this portal"),
    en: `Role: You are a web developer who helps beginner students.
Context: Project for the "Introduction to AI" module: a mini-portal about how AI translates Moroccan proverbs.
Task: Create a web page in HTML, CSS and JavaScript with: a "Guess the proverb" game, 10 cards with picture and audio, a results table with a chart, a video player, a slideshow and an embedded PDF.
Format: separate files (index.html, style.css, main.js), commented code.
Style / constraint: English first with a French option, zellige-inspired colours, readable on a phone, accessible.`,
    fr: `Rôle : Tu es un développeur web qui aide des étudiants débutants.
Contexte : Projet du module « Initiation à l'IA » : un mini-portail sur la traduction des proverbes marocains par l'IA.
Tâche : Crée une page web en HTML, CSS et JavaScript avec : un jeu « Devinez le proverbe », 10 fiches avec image et audio, un tableau de résultats avec graphique, un lecteur vidéo, un diaporama et un PDF intégré.
Format : fichiers séparés (index.html, style.css, main.js), code commenté.
Style / contrainte : anglais d'abord avec option française, couleurs inspirées du zellige, lisible sur téléphone, accessible.` }
];
$("#prompts").innerHTML = PROMPTS.map(p => `
  <details class="prompt"><summary>${p.titre}</summary><pre class="t-en">${p.en}</pre><pre class="t-fr">${p.fr}</pre><pre class="t-ar" dir="ltr">${p.en}</pre></details>`).join("");

/* ---------- 8. Expérience 2 : darija en lettres latines ---------- */
const VERDICT2 = {
  sens: t("Sens ✓", "Meaning ✓"),
  partiel: t("Partiel ~", "Partial ~"),
  litteral: t("Littéral ✗", "Literal ✗"),
  erreur: t("Erreur ✗✗", "Error ✗✗")
};
function renderExp2() {
  const done = OUTILS.filter(o => PROVERBES.some(p => RESULTATS2[key(p.id, o)]));
  $("#exp2-table").innerHTML = `
    <thead><tr><th>${t("Proverbe (lettres latines)", "Proverb (Latin letters)")}</th>${OUTILS.map(o => `<th>${toolName(o)}</th>`).join("")}</tr></thead>
    <tbody>${PROVERBES.map(p => `
      <tr><td style="text-align:left"><i>${p.translit}</i></td>
      ${OUTILS.map(o => {
        const r = RESULTATS2[key(p.id, o)];
        const tx = r && (typeof r.texte === "object" ? t(r.texte.fr, r.texte.en, r.texte.en) : r.texte);
        return r ? `<td><span class="cell-btn ${r.verdict}" title="${(r.texte.en || r.texte).replace(/"/g, "&quot;")}" style="display:inline-block">${VERDICT2[r.verdict]}</span><br><small style="color:var(--ink-soft)">${tx}</small></td>`
                 : `<td><small style="color:var(--ink-soft)">${t("à tester", "to test")}</small></td>`;
      }).join("")}</tr>`).join("")}
    </tbody>`;
}

/* ---------- 9. Essayez vous-même ---------- */
let tryScript = "ar";
function buildPrompt(text, full) {
  if (!full) return "Translate into English: " + text;
  return `Role: You are an expert translator of Moroccan Darija.
Context: This is a Moroccan proverb, not a literal sentence.
Task: Give its word-for-word translation, its real meaning, and the closest English proverb.
Format: three short lines.
Style: simple English.
Proverb: ${text}`;
}
function updateTry() {
  const text = $("#try-text").value.trim();
  const prompt = buildPrompt(text, $("#try-full").checked);
  $("#try-prompt").textContent = prompt;
  $("#try-gt").href = "https://translate.google.com/?sl=auto&tl=en&op=translate&text=" + encodeURIComponent(text);
  $("#try-cg").href = "https://chatgpt.com/?q=" + encodeURIComponent(prompt);
  const p = PROVERBES.find(x => x.id === Number($("#try-select").value));
  $("#try-meaning").innerHTML = p
    ? `<p><b>${t("Vrai sens", "Real meaning")} :</b> ${t(p.sens.fr, p.sens.en)}</p><p><b>${t("Équivalent anglais", "English equivalent")} :</b> <i>${p.equivalent.en}</i></p>`
    : `<p>${t("Votre propre proverbe : à vous de juger la réponse !", "Your own proverb: you judge the answer!")}</p>`;
}
function fillTryText() {
  const p = PROVERBES.find(x => x.id === Number($("#try-select").value));
  if (p) $("#try-text").value = tryScript === "ar" ? p.darija : p.translit;
  $("#try-text").dir = tryScript === "ar" && p ? "rtl" : "ltr";
  updateTry();
}
$("#try-select").innerHTML = PROVERBES.map(p => `<option value="${p.id}">${p.id}. ${p.translit} — ${p.darija}</option>`).join("") +
  `<option value="0">✏️ Your own / Le vôtre</option>`;
$("#try-select").addEventListener("change", () => { if ($("#try-select").value === "0") { $("#try-text").value = ""; $("#try-text").dir = "auto"; updateTry(); $("#try-text").focus(); } else fillTryText(); });
document.querySelectorAll("[data-script]").forEach(b => b.addEventListener("click", () => {
  tryScript = b.dataset.script;
  document.querySelectorAll("[data-script]").forEach(x => x.setAttribute("aria-pressed", x === b));
  fillTryText();
}));
$("#try-text").addEventListener("input", updateTry);
$("#try-full").addEventListener("change", updateTry);
$("#try-copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("#try-prompt").textContent); $("#try-copy").innerHTML = t("Copié ✓", "Copied ✓"); }
  catch (e) { const r = document.createRange(); r.selectNodeContents($("#try-prompt")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
});

/* ---------- 10. Mini-quiz ---------- */
const QUIZ = [
  { q: t("Pourquoi Google Traduction échoue-t-il plus souvent avec la darija ?", "Why does Google Translate fail more often with Darija?"),
    c: [t("Parce que la darija a peu de données en ligne", "Because Darija has little data online"), t("Parce que les proverbes sont trop longs", "Because proverbs are too long"), t("Parce que Google n'aime pas le Maroc", "Because Google does not like Morocco")],
    a: 0, f: t("Les données sont le carburant de l'IA : moins de données, moins d'apprentissage (Section II, p. 24).", "Data is the fuel of AI: less data, less learning (Section II, p. 24).") },
  { q: t("« Translate into English: … », sans exemple ni contexte, est un prompt…", "\"Translate into English: …\", with no example and no context, is a…"),
    c: [t("few-shot", "few-shot prompt"), t("zero-shot", "zero-shot prompt"), t("chain-of-thought", "chain-of-thought prompt")],
    a: 1, f: t("Zero-shot : une consigne sans exemple (Section V, p. 62).", "Zero-shot: an instruction with no example (Section V, p. 62).") },
  { q: t("ChatGPT et Gemini sont des exemples de…", "ChatGPT and Gemini are examples of…"),
    c: [t("systèmes à règles", "rule-based systems"), t("grands modèles de langage (IA générative)", "large language models (generative AI)"), t("moteurs de recherche", "search engines")],
    a: 1, f: t("Ils génèrent du texte à partir de ce qu'ils ont appris sur d'énormes quantités de données (Section III).", "They generate text from what they learned on huge amounts of data (Section III).") },
  { q: t("Une langue moins bien traitée parce qu'elle est peu présente dans les données : c'est…", "A language served less well because it is rare in the data: that is…"),
    c: [t("un biais", "a bias"), t("une hallucination", "a hallucination"), t("un virus", "a virus")],
    a: 0, f: t("Les données déséquilibrées créent des biais (Section IV, p. 51–53).", "Unbalanced data creates bias (Section IV, p. 51–53).") },
  { q: t("Quelle est la meilleure pratique pour traduire un proverbe avec l'IA ?", "What is the best practice to translate a proverb with AI?"),
    c: [t("Copier la réponse sans la lire", "Copy the answer without reading it"), t("Utiliser seulement Google Traduction", "Only use Google Translate"), t("Choisir le bon outil et faire vérifier par un locuteur natif", "Choose the right tool and have a native speaker check it")],
    a: 2, f: t("La supervision humaine reste indispensable (Section IV).", "Human oversight is still essential (Section IV).") }
];
let quizScore = 0, quizDone = 0;
function renderQuiz() {
  $("#quiz-box").innerHTML = QUIZ.map((x, i) => `
    <div class="qz" data-i="${i}"><div class="q">${i + 1}. ${x.q}</div>
      <div class="ch">${x.c.map((c, j) => `<button type="button" data-j="${j}">${c}</button>`).join("")}</div>
      <div class="fb"></div></div>`).join("") + `<div class="qz-score" id="qz-score"></div>`;
  quizScore = 0; quizDone = 0;
  document.querySelectorAll(".qz button").forEach(b => b.addEventListener("click", () => {
    const box = b.closest(".qz"), x = QUIZ[Number(box.dataset.i)], j = Number(b.dataset.j);
    if (box.dataset.done) return; box.dataset.done = "1"; quizDone++;
    box.querySelectorAll("button").forEach(bb => { if (Number(bb.dataset.j) === x.a) bb.classList.add("good"); });
    if (j === x.a) quizScore++; else b.classList.add("bad");
    box.querySelector(".fb").innerHTML = (j === x.a ? "✅ " : "❌ ") + x.f;
    if (quizDone === QUIZ.length) $("#qz-score").innerHTML = `${t("Score", "Score")} : ${quizScore} / ${QUIZ.length} <button type="button" class="btn small ghost" id="qz-again">${t("Recommencer", "Try again")}</button>`,
      $("#qz-again").addEventListener("click", renderQuiz);
  }));
}

/* ---------- Démarrage ---------- */
$("#stat-tools").textContent = OUTILS.length;
startGame();
renderCards("all");
renderResults();
setupMedia(document);
showSlide(0);
renderExp2();
fillTryText();
renderQuiz();
