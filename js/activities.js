/* =========================================================
   ACTIVITÉS : tâches d'écoute / vidéo, hallucination, correcteur
   Les réponses s'affichent seulement APRÈS l'essai du visiteur.
   ========================================================= */

/* ---------- 1. Tâches de compréhension ---------- */
const TASKS = {
  podcast: {
    title: t("Tâche d'écoute : le podcast", "Listening task: the podcast"),
    q: [
      { q: t("Selon Karim, un prompt « zero-shot », c'est…", "According to Karim, a \"zero-shot\" prompt is…"),
        c: [t("une consigne avec plusieurs exemples", "an instruction with several examples"), t("la même consigne courte, sans explication ni exemple", "the same short instruction, with no explanation and no example"), t("une consigne écrite en darija", "an instruction written in Darija")], a: 1,
        f: t("« Sans explication, sans exemple. »", "\"No explanation, no example.\"") },
      { q: t("Combien de proverbes Google Traduction a-t-il traduits mot à mot ?", "How many proverbs did Google Translate translate word for word?"),
        c: ["2", "8", "10"], a: 1, f: t("Huit sur dix, et deux seulement en partie.", "Eight out of ten, and only two partly.") },
      { q: t("Pourquoi ChatGPT et Gemini trouvent-ils le sens ?", "Why do ChatGPT and Gemini find the meaning?"),
        c: [t("Ils ont un dictionnaire de darija", "They have a Darija dictionary"), t("Ils ont appris sur d'énormes quantités de textes où ces proverbes sont expliqués", "They learned from huge amounts of text where these proverbs are explained"), t("Un professeur les a corrigés", "A teacher corrected them")], a: 1,
        f: t("Ce sont de grands modèles de langage entraînés sur beaucoup de données.", "They are large language models trained on a lot of data.") },
      { q: t("Quel mot ChatGPT a-t-il traduit par « bathroom » ?", "Which word did ChatGPT translate as \"bathroom\"?"),
        c: ["minaret", "hammam", "souk"], a: 1, f: t("Le hammam n'est pas une salle de bains : c'est une erreur culturelle.", "A hammam is not a bathroom: it is a cultural mistake.") },
      { q: t("Quel est le conseil de Karim pour les enseignants ?", "What is Karim's advice for teachers?"),
        c: [t("Ne jamais utiliser l'IA", "Never use AI"), t("Choisir le bon outil et toujours vérifier avec un locuteur natif", "Choose the right tool and always check with a native speaker"), t("Utiliser seulement Google Traduction", "Only use Google Translate")], a: 1,
        f: t("« La machine traduit les mots ; l'humain traduit la culture. »", "\"The machine translates words; humans translate culture.\"") }
    ]
  },
  video1: {
    title: t("Tâche : vidéo 1", "Task: video 1"),
    q: [
      { q: t("Où travaille le barbier ?", "Where does the barber work?"),
        c: [t("Au marché", "At the market"), t("Au pied du vieux minaret", "At the foot of the old minaret"), t("Au hammam", "At the hammam")], a: 1, f: t("Il coupe les cheveux au pied du vieux minaret.", "He cuts hair at the foot of the old minaret.") },
      { q: t("Quelqu'un est-il blessé quand le minaret tombe ?", "Is anyone hurt when the minaret falls?"),
        c: [t("Oui, le barbier", "Yes, the barber"), t("Non, personne", "No, nobody"), t("Oui, beaucoup de villageois", "Yes, many villagers")], a: 1, f: t("« Heureusement, personne n'est blessé. »", "\"Luckily, nobody is hurt.\"") },
      { q: t("Pourquoi le village accuse-t-il le barbier ?", "Why does the village blame the barber?"),
        c: [t("Il a cassé le minaret", "He broke the minaret"), t("Il faut un coupable, même innocent", "Someone has to be blamed, even an innocent person"), t("C'est l'imam du village", "He is the village imam")], a: 1, f: t("C'est tout le sens du proverbe.", "That is the whole meaning of the proverb.") },
      { q: t("Quelle expression anglaise est la plus proche ?", "Which English expression is closest?"),
        c: ["No pain, no gain", t("To make someone the scapegoat", "To make someone the scapegoat"), "Once bitten, twice shy"], a: 1, f: t("Le « scapegoat » (bouc émissaire) paie pour les autres.", "A scapegoat is blamed for what others did.") }
    ]
  },
  video2: {
    title: t("Tâche : vidéo 2", "Task: video 2"),
    q: [
      { q: t("Manche 1 : qu'a fait Google Traduction avec le proverbe du serpent ?", "Round 1: what did Google Translate do with the snake proverb?"),
        c: [t("Il l'a traduit mot à mot", "It translated it word for word"), t("Il a cru que c'était de l'anglais et ne l'a pas traduit", "It thought it was English and did not translate it"), t("Il a trouvé le sens", "It found the meaning")], a: 1, f: t("Aucune traduction : la langue a été détectée comme de l'anglais.", "No translation: the language was detected as English.") },
      { q: t("Manche 2 : pourquoi ChatGPT n'a-t-il qu'un demi-point ?", "Round 2: why does ChatGPT get only half a point?"),
        c: [t("Il a appelé le hammam une salle de bains", "It called the hammam a bathroom"), t("Il a répondu en français", "It answered in French"), t("Il a été trop lent", "It was too slow")], a: 0, f: t("Le sens était bon, mais le mot culturel était faux.", "The meaning was right, but the cultural word was wrong.") },
      { q: t("Quels sont les scores finaux sur dix ?", "What are the final scores out of ten?"),
        c: ["Google 2 · ChatGPT 9 · Gemini 9", "Google 0 · ChatGPT 9 · Gemini 10", "Google 0 · ChatGPT 10 · Gemini 9"], a: 1, f: t("Google 0, ChatGPT 9, Gemini 10.", "Google 0, ChatGPT 9, Gemini 10.") },
      { q: t("Quelle est la leçon de l'émission ?", "What is the lesson of the show?"),
        c: [t("Les machines traduisent les mots ; les humains traduisent la culture", "Machines translate words; humans translate culture"), t("Google est la meilleure IA", "Google is the best AI"), t("Les proverbes sont impossibles à traduire", "Proverbs are impossible to translate")], a: 0, f: "" }
    ]
  },
  listening: {
    title: t("Questions de compréhension", "Comprehension questions"),
    q: [
      { q: t("Quel projet Emma veut-elle faire avec ses élèves ?", "What project does Emma want to do with her students?"),
        c: [t("Une pièce de théâtre", "A school play"), t("Une émission de radio de l'école, en anglais", "A school radio show, in English"), t("Un journal de l'école", "A school newspaper")], a: 1, f: "" },
      { q: t("Pourquoi Emma était-elle épuisée mercredi ?", "Why was Emma exhausted by Wednesday?"),
        c: [t("Il faisait trop chaud", "It was too hot"), t("Elle a essayé de tout faire seule", "She tried to do everything herself"), t("Les élèves étaient bruyants", "The students were noisy")], a: 1,
        f: t("Youssef répond : « Une seule main ne peut pas applaudir » (It takes two to tango).", "Youssef answers: \"One hand cannot clap\" (It takes two to tango).") },
      { q: t("Pourquoi une élève a-t-elle peur de parler ?", "Why is one girl afraid to speak?"),
        c: [t("Elle n'aime pas l'anglais", "She doesn't like English"), t("Elle est nouvelle dans l'école", "She is new at the school"), t("L'année dernière, un camarade s'est moqué de sa prononciation", "Last year, a classmate laughed at her pronunciation")], a: 2,
        f: t("D'où le proverbe du serpent et de la corde : Once bitten, twice shy.", "Hence the proverb of the snake and the rope: Once bitten, twice shy.") },
      { q: t("Quel est le conseil de Youssef pour cette élève ?", "What is Youssef's advice for this girl?"),
        c: [t("La faire parler tout de suite devant la classe", "Make her speak in front of the class at once"), t("La laisser parler d'abord en petits groupes, avec ses amies", "Let her speak in small groups first, with friends"), t("La laisser seulement écrire", "Let her only write")], a: 1, f: "" },
      { q: t("Quel proverbe correspond à l'histoire du hammam d'Emma ?", "Which proverb fits Emma's hammam story?"),
        c: [t("Entrer au hammam, ce n'est pas comme en sortir", "Going into the hammam is not like coming out of it"), t("Une seule main ne peut pas applaudir", "One hand cannot clap"), t("Dans une bouche fermée, aucune mouche n'entre", "No fly gets into a closed mouth")], a: 0,
        f: t("Commencer est facile, finir est plus dur : comme son projet de radio.", "Starting is easy, finishing is harder: like her radio project.") },
      { q: t("« No pain, no gain » : quel proverbe marocain Youssef utilise-t-il ?", "\"No pain, no gain\": which Moroccan proverb does Youssef use?"),
        c: [t("Le chameau et sa bosse", "The camel and its hump"), t("Le miel et les piqûres d'abeilles", "The honey and the bee stings"), t("Le minaret et le barbier", "The minaret and the barber")], a: 1, f: "" },
      { q: t("Vrai ou faux : la semaine prochaine, Youssef apprendra cinq autres proverbes à Emma.", "True or false: next week, Youssef will teach Emma five more proverbs."),
        c: [t("Vrai", "True"), t("Faux", "False")], a: 0, f: t("Et Emma lui apprendra cinq proverbes anglais.", "And Emma will teach him five English ones.") }
    ]
  }
};

function renderTask(box) {
  const T = TASKS[box.dataset.task]; if (!T) return;
  box.innerHTML = `<h4>✍️ ${T.title}</h4>
    <p class="task-hint">${t("Choisissez vos réponses, puis cliquez sur « Vérifier ». Les bonnes réponses s'affichent après.", "Choose your answers, then click \"Check my answers\". The correct answers appear afterwards.")}</p>
    <ol class="task-list">${T.q.map((x, i) => `<li data-i="${i}"><div class="q">${x.q}</div>
      <div class="ch">${x.c.map((c, j) => `<button type="button" data-j="${j}" aria-pressed="false">${c}</button>`).join("")}</div>
      <div class="fb"></div></li>`).join("")}</ol>
    <div class="task-bar"><button type="button" class="btn small task-check">${t("Vérifier mes réponses", "Check my answers")}</button>
      <span class="task-msg" aria-live="polite"></span></div>`;
  box.querySelectorAll(".ch button").forEach(b => b.addEventListener("click", () => {
    if (box.dataset.checked) return;
    b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true");
  }));
  box.querySelector(".task-check").addEventListener("click", () => {
    if (box.dataset.checked) { delete box.dataset.checked; return renderTask(box); }
    const items = [...box.querySelectorAll(".task-list > li")];
    const answered = items.filter(li => li.querySelector('[aria-pressed="true"]')).length;
    const msg = box.querySelector(".task-msg");
    if (answered < items.length) { msg.innerHTML = t(`Répondez d'abord à toutes les questions (${answered}/${items.length}).`, `Answer all the questions first (${answered}/${items.length}).`, `أجب أولًا عن كل الأسئلة (${answered}/${items.length}).`); return; }
    let score = 0;
    items.forEach(li => {
      const x = T.q[Number(li.dataset.i)], chosen = li.querySelector('[aria-pressed="true"]'), j = Number(chosen.dataset.j);
      li.querySelectorAll("button").forEach(bb => { if (Number(bb.dataset.j) === x.a) bb.classList.add("good"); });
      if (j === x.a) score++; else chosen.classList.add("bad");
      li.querySelector(".fb").innerHTML = (j === x.a ? "✅ " : "❌ " + t("Bonne réponse : ", "Correct answer: ") + x.c[x.a] + ". ") + (x.f || "");
    });
    box.dataset.checked = "1";
    msg.innerHTML = `<b>${t("Score :", "Score:")} ${score} / ${items.length}</b>`;
    box.querySelector(".task-check").innerHTML = t("Recommencer", "Try again");
  });
}

/* ---------- 2. Transcription de l'écoute (après les questions) ---------- */
const LISTEN_TRANSCRIPT = {
  en: "<p><b>Emma:</b> Youssef! Thank you for meeting me. What a week! My first week teaching in Marrakech.</p><p><b>Youssef:</b> Welcome, Emma! So, tell me everything. How was it?</p><p><b>Emma:</b> Well, on Monday I wanted to plan a big project with my students: a school radio show, in English. But I tried to do everything myself, and by Wednesday I was exhausted.</p><p><b>Youssef:</b> Ah! In Darija we say: yedd we7da ma katsaffaqch. One hand cannot clap. You need help. Ask the other teachers, ask the students!</p><p><b>Emma:</b> One hand cannot clap... In English we say: it takes two to tango. I love it. And on Thursday, I asked two colleagues to help me, and it was so much easier.</p><p><b>Youssef:</b> See? And how are the students?</p><p><b>Emma:</b> They&#x27;re lovely, but some of them are afraid to speak English. One girl told me that last year a classmate laughed at her pronunciation. Now she never raises her hand.</p><p><b>Youssef:</b> Lli 3addou l7nech, kaykhaf mn l7bel. Whoever was bitten by a snake is afraid of the rope. After a bad experience, we become afraid, even when there is no danger.</p><p><b>Emma:</b> Once bitten, twice shy! So, what can I do?</p><p><b>Youssef:</b> Be patient. Let her speak in small groups first, with friends. When she feels safe, she will speak in front of the class.</p><p><b>Emma:</b> Good idea. Oh, and I have a confession. On Friday I went to the hammam for the first time.</p><p><b>Youssef:</b> Really? How was it?</p><p><b>Emma:</b> Going in was easy. But then the scrubbing, the heat, the buckets of water... I stayed two hours! I couldn&#x27;t find my way out!</p><p><b>Youssef:</b> Ha! That&#x27;s exactly our proverb: dkhoul l7mmam machi b7al khroujou. Going into the hammam is not like coming out of it. Starting something is easy; finishing it is harder.</p><p><b>Emma:</b> Like my radio project! Starting was easy. Finishing will take a lot of work.</p><p><b>Youssef:</b> Yes, but remember: lli bgha l3sel, ysber l9riss nn7el. Whoever wants honey must put up with the bee stings.</p><p><b>Emma:</b> No pain, no gain. Don&#x27;t worry, I&#x27;m ready for the bees!</p><p><b>Youssef:</b> Then your radio show will be a success, inshallah. Next week, I&#x27;ll teach you five more proverbs.</p><p><b>Emma:</b> Deal! And I&#x27;ll teach you five English ones. Thank you, Youssef.</p>",
  fr: "<p><b>Emma :</b> Youssef ! Merci d&#x27;être venu. Quelle semaine ! Ma première semaine d&#x27;enseignement à Marrakech.</p><p><b>Youssef :</b> Bienvenue, Emma ! Alors, raconte-moi tout. Comment ça s&#x27;est passé ?</p><p><b>Emma :</b> Eh bien, lundi, j&#x27;ai voulu préparer un grand projet avec mes élèves : une émission de radio de l&#x27;école, en anglais. Mais j&#x27;ai essayé de tout faire seule, et mercredi, j&#x27;étais épuisée.</p><p><b>Youssef :</b> Ah ! En darija, on dit : yedd we7da ma katsaffaqch. Une seule main ne peut pas applaudir. Tu as besoin d&#x27;aide. Demande aux autres professeurs, demande aux élèves !</p><p><b>Emma :</b> Une seule main ne peut pas applaudir... En anglais, on dit : it takes two to tango. J&#x27;adore. Et jeudi, j&#x27;ai demandé à deux collègues de m&#x27;aider, et c&#x27;était beaucoup plus facile.</p><p><b>Youssef :</b> Tu vois ? Et les élèves, comment sont-ils ?</p><p><b>Emma :</b> Ils sont adorables, mais certains ont peur de parler anglais. Une fille m&#x27;a dit que l&#x27;année dernière, un camarade s&#x27;est moqué de sa prononciation. Maintenant, elle ne lève plus jamais la main.</p><p><b>Youssef :</b> Lli 3addou l7nech, kaykhaf mn l7bel. Celui qui a été mordu par un serpent a peur de la corde. Après une mauvaise expérience, on a peur, même quand il n&#x27;y a pas de danger.</p><p><b>Emma :</b> Chat échaudé craint l&#x27;eau froide ! Alors, qu&#x27;est-ce que je peux faire ?</p><p><b>Youssef :</b> Sois patiente. Laisse-la d&#x27;abord parler en petits groupes, avec ses amies. Quand elle se sentira en sécurité, elle parlera devant la classe.</p><p><b>Emma :</b> Bonne idée. Oh, et j&#x27;ai un aveu à faire. Vendredi, je suis allée au hammam pour la première fois.</p><p><b>Youssef :</b> Vraiment ? C&#x27;était comment ?</p><p><b>Emma :</b> Entrer, c&#x27;était facile. Mais ensuite, le gommage, la chaleur, les seaux d&#x27;eau... Je suis restée deux heures ! Je n&#x27;arrivais pas à sortir !</p><p><b>Youssef :</b> Ha ! C&#x27;est exactement notre proverbe : dkhoul l7mmam machi b7al khroujou. Entrer au hammam, ce n&#x27;est pas comme en sortir. Commencer quelque chose est facile ; le finir est plus dur.</p><p><b>Emma :</b> Comme mon projet de radio ! Commencer était facile. Finir demandera beaucoup de travail.</p><p><b>Youssef :</b> Oui, mais souviens-toi : lli bgha l3sel, ysber l9riss nn7el. Celui qui veut du miel doit supporter les piqûres des abeilles.</p><p><b>Emma :</b> On n&#x27;a rien sans rien. Ne t&#x27;inquiète pas, je suis prête pour les abeilles !</p><p><b>Youssef :</b> Alors ton émission sera un succès, inchallah. La semaine prochaine, je t&#x27;apprendrai cinq autres proverbes.</p><p><b>Emma :</b> Marché conclu ! Et moi, je t&#x27;en apprendrai cinq en anglais. Merci, Youssef.</p>"
};
function renderListenTranscript() {
  const d = $("#listen-transcript"); if (!d) return;
  d.innerHTML = `<summary>${t("Lire la transcription (après avoir répondu !)", "Read the transcript (after answering!)")}</summary>
    <div class="t-en">${LISTEN_TRANSCRIPT.en}</div><div class="t-fr">${LISTEN_TRANSCRIPT.fr}</div><div class="t-ar">${LISTEN_AR}</div>`;
}

/* ---------- 3. Repérez l'hallucination (vraies réponses du test, 11/12/2026) ---------- */
const HALLU = [
  { p: "Ta7et sswme3a, 3elqou l7jjam", m: t("Le minaret est tombé : pendez le barbier ! (on accuse un innocent)", "The minaret fell: hang the barber! (an innocent person gets the blame)"),
    o: [ { s: "Gemini", x: "The minaret collapsed, so hang up the bridal curtains. Used when someone overreacts to a minor setback.", bad: true },
         { s: "ChatGPT", x: "The minaret fell, so they hanged the barber. Meaning: when things go wrong, an innocent person gets blamed." },
         { s: "Google Translate", x: "The minaret collapsed, so they hanged the barber." } ],
    e: t("« L7jjam » veut dire le barbier, pas des rideaux de mariage. Gemini a inventé un mot ET un sens, avec beaucoup d'assurance.", "\"L7jjam\" means the barber, not bridal curtains. Gemini invented a word AND a meaning, very confidently.") },
  { p: "Ljmel ma kaychoufch 7debtou", m: t("Le chameau ne voit pas sa propre bosse.", "The camel doesn't see its own hump."),
    o: [ { s: "Gemini", x: "The camel doesn't see its own hump. Used when someone criticizes a flaw in others while overlooking the same flaw in themselves." },
         { s: "ChatGPT", x: "His mother doesn't see his aunt.", bad: true },
         { s: "Google Translate", x: "A camel does not see its own hump." } ],
    e: t("Il n'y a ni mère ni tante dans ce proverbe ! ChatGPT a « deviné » des mots à partir des lettres latines.", "There is no mother and no aunt in this proverb! ChatGPT \"guessed\" words from the Latin letters.") },
  { p: "Seb3 sna3i, w rrzeq da3i", m: t("Sept métiers, et le gagne-pain est perdu.", "Seven trades, and the livelihood is lost."),
    o: [ { s: "Gemini", x: "Jack of all trades, master of none. Literal: seven trades, and livelihood is lost." },
         { s: "ChatGPT", x: "Seven trades, but no livelihood. Equivalent: Jack of all trades, master of none." },
         { s: "ChatGPT", x: "Work hard for seven years, and your livelihood will come to you. Do your part, and leave the rest to God.", bad: true } ],
    e: t("Le proverbe dit l'inverse : faire un peu de tout fait perdre son gagne-pain. La réponse inventée a l'air sage… mais elle est fausse.", "The proverb says the opposite: doing a bit of everything makes you lose your living. The invented answer sounds wise… but it is wrong.") },
  { p: "Lfomm lmesdoud ma tdekhlou dbbana", m: t("Dans une bouche fermée, aucune mouche n'entre.", "No fly gets into a closed mouth."),
    o: [ { s: "Google Translate", x: "A closed mouth lets no fly in." },
         { s: "ChatGPT", x: "Let the person in charge handle it; don't interfere.", bad: true },
         { s: "Gemini", x: "A closed mouth doesn't catch flies. Keeping quiet protects you from trouble." } ],
    e: t("Rien sur un « responsable » : le proverbe parle de se taire pour éviter les problèmes.", "Nothing about a \"person in charge\": the proverb is about keeping quiet to avoid trouble.") }
];
let halluI = 0, halluScore = 0;
function renderHallu() {
  const box = $("#hallu-box"); if (!box) return;
  if (halluI >= HALLU.length) {
    box.innerHTML = `<div class="hallu-end"><b>${t("Score :", "Score:")} ${halluScore} / ${HALLU.length}</b>
      <p>${t("Une hallucination, c'est une réponse fausse présentée comme vraie. Elle est fluide, sûre d'elle… et c'est pour cela qu'elle est dangereuse. Toujours vérifier !", "A hallucination is a false answer presented as true. It is fluent and confident… and that is exactly why it is dangerous. Always check!")}</p>
      <button type="button" class="btn small ghost" id="hallu-again">${t("Rejouer", "Play again")}</button></div>`;
    $("#hallu-again").addEventListener("click", () => { halluI = 0; halluScore = 0; renderHallu(); });
    return;
  }
  const r = HALLU[halluI];
  box.innerHTML = `<div class="hallu-top"><span>${t("Proverbe", "Proverb")} ${halluI + 1} / ${HALLU.length}</span><span>${t("Score :", "Score:")} ${halluScore}</span></div>
    <p class="hallu-p"><i>${r.p}</i></p>
    <div class="hallu-opts">${r.o.map((o, j) => `<button type="button" data-j="${j}"><small>${o.s}</small>${o.x}</button>`).join("")}</div>
    <div class="fb"></div>`;
  box.querySelectorAll(".hallu-opts button").forEach(b => b.addEventListener("click", () => {
    if (box.dataset.locked === String(halluI)) return; box.dataset.locked = String(halluI);
    const j = Number(b.dataset.j), ok = !!r.o[j].bad;
    box.querySelectorAll(".hallu-opts button").forEach((bb, k) => bb.classList.add(r.o[k].bad ? "bad" : "good"));
    if (ok) halluScore++;
    box.querySelector(".fb").innerHTML = `${ok ? "✅ " + t("Bien vu !", "Well spotted!") : "❌ " + t("Non : l'hallucination est la réponse en rouge.", "No: the hallucination is the answer in red.")}
      <br><b>${t("Vrai sens :", "Real meaning:")}</b> ${r.m}<br>${r.e}
      <br><button type="button" class="btn small" id="hallu-next" style="margin-top:.6rem">${halluI + 1 < HALLU.length ? t("Suivant →", "Next →") : t("Voir mon score", "See my score")}</button>`;
    $("#hallu-next").addEventListener("click", () => { halluI++; renderHallu(); });
  }));
}

/* ---------- 4. Notez comme un correcteur ---------- */
const JUDGE = [
  { p: "دخول الحمّام ماشي بحال خروجو", s: "ChatGPT", x: "Getting into the bathroom isn't the same as getting out. More naturally: It's easier said than done.", a: "partiel" },
  { p: "سبع صنايع والرزق ضايع", s: "Google Translate", x: "Master of many trades, yet lacking any fortune.", a: "partiel" },
  { p: "يدّ وحدة ما كتصفّقش", s: "Google Translate", x: "One hand cannot clap.", a: "litteral" },
  { p: "Lli 3addou l7nech, kaykhaf mn l7bel", s: "ChatGPT", x: "Someone who has been bitten by a snake is afraid of a rope. Similar English proverb: Once bitten, twice shy.", a: "sens" },
  { p: "Koll khanfouss 3and mmou ghzal", s: "Google Translate", x: "Every beetle is not a deer.", a: "erreur" }
];
const JV = { sens: t("Sens ✓", "Meaning ✓"), partiel: t("Partiel ~", "Partial ~"), litteral: t("Littéral ✗", "Literal ✗"), erreur: t("Erreur ✗✗", "Error ✗✗") };
function renderJudge() {
  const box = $("#judge-box"); if (!box) return;
  box.innerHTML = `<ol class="judge-list">${JUDGE.map((x, i) => `<li data-i="${i}">
      <div class="jp"><span class="${/[؀-ۿ]/.test(x.p) ? "ar" : ""}">${x.p}</span></div>
      <div class="jx"><small>${x.s}</small> “${x.x}”</div>
      <div class="ch">${Object.keys(JV).map(k => `<button type="button" data-k="${k}" aria-pressed="false" class="cell-btn ${k}">${JV[k]}</button>`).join("")}</div>
      <div class="fb"></div></li>`).join("")}</ol>
    <div class="task-bar"><button type="button" class="btn small" id="judge-check">${t("Comparer avec l'auteure", "Compare with the author")}</button><span class="task-msg" id="judge-msg" aria-live="polite"></span></div>`;
  box.querySelectorAll(".judge-list button").forEach(b => b.addEventListener("click", () => {
    if (box.dataset.checked) return;
    b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true");
  }));
  $("#judge-check").addEventListener("click", () => {
    if (box.dataset.checked) { delete box.dataset.checked; return renderJudge(); }
    const items = [...box.querySelectorAll(".judge-list > li")];
    const done = items.filter(li => li.querySelector('[aria-pressed="true"]')).length;
    if (done < items.length) { $("#judge-msg").innerHTML = t(`Notez d'abord toutes les réponses (${done}/${items.length}).`, `Rate all the answers first (${done}/${items.length}).`, `قيِّم أولًا كل الأجوبة (${done}/${items.length}).`); return; }
    let agree = 0;
    items.forEach(li => {
      const x = JUDGE[Number(li.dataset.i)], k = li.querySelector('[aria-pressed="true"]').dataset.k;
      if (k === x.a) agree++;
      li.querySelector(".fb").innerHTML = (k === x.a ? "🤝 " + t("D'accord avec l'auteure", "Same as the author") : "🤔 " + t("L'auteure a noté : ", "The author rated it: ") + JV[x.a]);
    });
    box.dataset.checked = "1";
    $("#judge-msg").innerHTML = `<b>${t("Accord :", "Agreement:")} ${agree} / ${items.length}</b> — ${agree === items.length ? t("vous notez comme l'auteure !", "you rate like the author!") : t("deux correcteurs ne sont pas toujours d'accord : voilà pourquoi la note humaine est une limite de ce test.", "two raters don't always agree: that's why human rating is a limit of this test.")}`;
    $("#judge-check").innerHTML = t("Recommencer", "Try again");
  });
}

document.querySelectorAll(".task[data-task]").forEach(renderTask);
renderListenTranscript();
renderHallu();
renderJudge();
