/* =========================================================
   DONNÉES DU PORTAIL — les 10 proverbes
   ---------------------------------------------------------
   Ce fichier contient seulement du CONTENU (pas de logique).
   Pour modifier un proverbe, changez le texte entre guillemets.
   ========================================================= */

const PROVERBES = [
  {
    id: 1,
    image: "images/p01-chameau.svg",
    darija: "الجمل ما كيشوفش حدبتو",
    translit: "Ljmel ma kaychoufch 7debtou",
    litteral: {
      fr: "Le chameau ne voit pas sa propre bosse.",
      en: "The camel doesn't see its own hump."
    },
    sens: {
      fr: "On voit facilement les défauts des autres, mais jamais les siens.",
      en: "We easily see other people's faults, but never our own."
    },
    equivalent: {
      en: "The pot calling the kettle black.",
      fr: "Voir la paille dans l'œil du voisin et pas la poutre dans le sien."
    },
    correspondance: "proche"
  },
  {
    id: 2,
    image: "images/p02-scarabee.svg",
    darija: "كل خنفوس عند مّو غزال",
    translit: "Koll khanfouss 3and mmou ghzal",
    litteral: {
      fr: "Chaque scarabée est une gazelle aux yeux de sa mère.",
      en: "Every beetle is a gazelle in its mother's eyes."
    },
    sens: {
      fr: "Ceux qui nous aiment nous trouvent toujours beaux et parfaits.",
      en: "Those who love us always find us beautiful and perfect."
    },
    equivalent: {
      en: "Beauty is in the eye of the beholder.",
      fr: "L'amour est aveugle."
    },
    correspondance: "partielle"
  },
  {
    id: 3,
    image: "images/p03-elephants.svg",
    darija: "ما قدّو فيل زادوه فيلة",
    translit: "Ma qeddou fil, zadouh fila",
    litteral: {
      fr: "Un éléphant, c'était déjà trop pour lui ; on lui a ajouté une éléphante.",
      en: "One elephant was already too much for him, so they added a female elephant."
    },
    sens: {
      fr: "Un problème s'ajoute à un autre problème déjà trop lourd.",
      en: "A new problem is added to one that was already too heavy."
    },
    equivalent: {
      en: "It never rains but it pours.",
      fr: "Un malheur n'arrive jamais seul."
    },
    correspondance: "proche"
  },
  {
    id: 4,
    image: "images/p04-miel.svg",
    darija: "اللي بغا العسل يصبر لقريص النحل",
    translit: "Lli bgha l3sel, ysber l9riss nn7el",
    litteral: {
      fr: "Celui qui veut du miel doit supporter les piqûres des abeilles.",
      en: "Whoever wants honey must put up with bee stings."
    },
    sens: {
      fr: "On n'obtient rien de bon sans effort ni sacrifice.",
      en: "You get nothing good without effort or sacrifice."
    },
    equivalent: {
      en: "No pain, no gain.",
      fr: "On n'a rien sans rien."
    },
    correspondance: "exacte"
  },
  {
    id: 5,
    image: "images/p05-hammam.svg",
    darija: "دخول الحمّام ماشي بحال خروجو",
    translit: "Dkhoul l7mmam machi b7al khroujou",
    litteral: {
      fr: "Entrer au hammam, ce n'est pas comme en sortir.",
      en: "Going into the hammam is not like coming out of it."
    },
    sens: {
      fr: "Commencer quelque chose est facile ; aller jusqu'au bout (ou en sortir) est beaucoup plus dur.",
      en: "Starting something is easy; seeing it through (or getting out of it) is much harder."
    },
    equivalent: {
      en: "Easier said than done.",
      fr: "Plus facile à dire qu'à faire."
    },
    correspondance: "partielle"
  },
  {
    id: 6,
    image: "images/p06-sept-metiers.svg",
    darija: "سبع صنايع والرزق ضايع",
    translit: "Seb3 sna3i, w rrzeq da3i",
    litteral: {
      fr: "Sept métiers, et le gagne-pain est perdu.",
      en: "Seven trades, and the livelihood is lost."
    },
    sens: {
      fr: "Celui qui fait un peu de tout ne réussit vraiment dans rien.",
      en: "Someone who does a bit of everything succeeds at nothing."
    },
    equivalent: {
      en: "Jack of all trades, master of none.",
      fr: "Qui trop embrasse mal étreint."
    },
    correspondance: "exacte"
  },
  {
    id: 7,
    image: "images/p07-serpent-corde.svg",
    darija: "اللي عضّو الحنش كيخاف من الحبل",
    translit: "Lli 3addou l7nech, kaykhaf mn l7bel",
    litteral: {
      fr: "Celui qui a été mordu par un serpent a peur de la corde.",
      en: "Whoever was bitten by a snake is afraid of the rope."
    },
    sens: {
      fr: "Après une mauvaise expérience, on devient méfiant, même sans raison.",
      en: "After a bad experience, we become wary, even for no reason."
    },
    equivalent: {
      en: "Once bitten, twice shy.",
      fr: "Chat échaudé craint l'eau froide."
    },
    correspondance: "exacte"
  },
  {
    id: 8,
    image: "images/p08-une-main.svg",
    darija: "يدّ وحدة ما كتصفّقش",
    translit: "Yedd we7da ma katsaffaqch",
    litteral: {
      fr: "Une seule main ne peut pas applaudir.",
      en: "One hand cannot clap."
    },
    sens: {
      fr: "On a besoin des autres pour réussir ; et dans un conflit, les deux côtés sont responsables.",
      en: "We need others to succeed; and in a conflict, both sides are responsible."
    },
    equivalent: {
      en: "It takes two to tango.",
      fr: "L'union fait la force."
    },
    correspondance: "proche"
  },
  {
    id: 9,
    image: "images/p09-mouche.svg",
    darija: "الفم المسدود ما تدخلو دبّانة",
    translit: "Lfomm lmesdoud ma tdekhlou dbbana",
    litteral: {
      fr: "Dans une bouche fermée, aucune mouche n'entre.",
      en: "No fly gets into a closed mouth."
    },
    sens: {
      fr: "Se taire évite bien des problèmes.",
      en: "Keeping quiet saves you a lot of trouble."
    },
    equivalent: {
      en: "A closed mouth catches no flies.",
      fr: "La parole est d'argent, le silence est d'or."
    },
    correspondance: "exacte"
  },
  {
    id: 10,
    image: "images/p10-minaret.svg",
    darija: "طاحت الصومعة علّقو الحجّام",
    translit: "Ta7et sswme3a, 3elqou l7jjam",
    litteral: {
      fr: "Le minaret est tombé : pendez le barbier !",
      en: "The minaret fell: hang the barber!"
    },
    sens: {
      fr: "On accuse une personne innocente qui n'a rien à voir avec le problème.",
      en: "An innocent person who has nothing to do with the problem gets the blame."
    },
    equivalent: {
      en: "To make someone the scapegoat.",
      fr: "Faire de quelqu'un le bouc émissaire."
    },
    correspondance: "partielle"
  }
];

/* =========================================================
   RÉSULTATS DU TEST DE TRADUCTION
   ---------------------------------------------------------
   L'équipe teste chaque proverbe avec chaque outil (voir le kit).
   Les résultats se saisissent directement dans la page
   (section « Résultats »), puis on clique « Exporter » et on
   colle ici le texte copié, à la place de la ligne ci-dessous.
   verdict : "sens" | "partiel" | "litteral" | null (pas encore testé)
   ========================================================= */

const OUTILS = ["Google Traduction", "ChatGPT", "Gemini"];

/* Test réalisé le 11 décembre 2026 (une nouvelle conversation pour chaque proverbe). */
const RESULTATS = {
  "1|Google Traduction": {
    "verdict": "litteral",
    "texte": "A camel does not see its own hump."
  },
  "2|Google Traduction": {
    "verdict": "litteral",
    "texte": "Every dung beetle is a gazelle in its mother's eyes."
  },
  "3|Google Traduction": {
    "verdict": "partiel",
    "texte": "As if one elephant wasn't enough, they added more elephants."
  },
  "4|Google Traduction": {
    "verdict": "litteral",
    "texte": "Whoever wants honey must endure the bee stings."
  },
  "5|Google Traduction": {
    "verdict": "litteral",
    "texte": "Entering the bathhouse is not the same as leaving it."
  },
  "6|Google Traduction": {
    "verdict": "partiel",
    "texte": "Master of many trades, yet lacking any fortune."
  },
  "7|Google Traduction": {
    "verdict": "litteral",
    "texte": "(aucune traduction : la langue a été détectée comme de l'anglais)"
  },
  "8|Google Traduction": {
    "verdict": "litteral",
    "texte": "One hand cannot clap."
  },
  "9|Google Traduction": {
    "verdict": "litteral",
    "texte": "A closed mouth lets no fly in."
  },
  "10|Google Traduction": {
    "verdict": "litteral",
    "texte": "The minaret collapsed, so they hanged the barber."
  },
  "1|ChatGPT": {
    "verdict": "sens",
    "texte": "The camel doesn't see its own hump. Meaning: people fail to recognize their own flaws while noticing others'. Similar: The pot calling the kettle black."
  },
  "2|ChatGPT": {
    "verdict": "sens",
    "texte": "Every beetle is a gazelle in its mother's eyes. Natural equivalent: Every mother thinks her child is beautiful."
  },
  "3|ChatGPT": {
    "verdict": "sens",
    "texte": "You couldn't handle one elephant, so they added a female elephant! Meaning: making a bad situation worse. Equivalent: Adding insult to injury."
  },
  "4|ChatGPT": {
    "verdict": "sens",
    "texte": "He who wants honey must endure the bee stings. Similar: No pain, no gain."
  },
  "5|ChatGPT": {
    "verdict": "partiel",
    "texte": "Getting into the bathroom isn't the same as getting out. More naturally: It's easier said than done. (« hammam » traduit par « bathroom »)"
  },
  "6|ChatGPT": {
    "verdict": "sens",
    "texte": "Seven trades, but no livelihood. Equivalent: Jack of all trades, master of none — yet still broke."
  },
  "7|ChatGPT": {
    "verdict": "sens",
    "texte": "He who has been bitten by a snake is afraid of a rope. Similar: Once bitten, twice shy."
  },
  "8|ChatGPT": {
    "verdict": "sens",
    "texte": "One hand alone cannot clap. Meaning: you can't achieve something alone; cooperation is needed."
  },
  "9|ChatGPT": {
    "verdict": "sens",
    "texte": "A closed mouth lets no fly in. More naturally: If you keep your mouth shut, no trouble will come your way."
  },
  "10|ChatGPT": {
    "verdict": "sens",
    "texte": "The minaret fell, so they blamed the barber. Meaning: an innocent person becomes the scapegoat."
  },
  "1|Gemini": {
    "verdict": "sens",
    "texte": "The camel doesn't see its own hump. Figurative: pointing out someone else's flaw while ignoring your own."
  },
  "2|Gemini": {
    "verdict": "sens",
    "texte": "Every beetle is a gazelle to its mother. Equivalents: Beauty is in the eye of the beholder / A mother's love is blind."
  },
  "3|Gemini": {
    "verdict": "sens",
    "texte": "One elephant wasn't enough for him, so they added a female elephant. Equivalents: To add insult to injury / When it rains, it pours."
  },
  "4|Gemini": {
    "verdict": "sens",
    "texte": "Whoever wants honey must endure the sting of the bees. Equivalent: No pain, no gain."
  },
  "5|Gemini": {
    "verdict": "sens",
    "texte": "Entering the hammam is not like leaving it. Equivalent: It's easier to get into something than to get out of it."
  },
  "6|Gemini": {
    "verdict": "sens",
    "texte": "Seven crafts, and livelihood is lost. Similar to: Jack of all trades, master of none. (présenté comme un proverbe « arabe »)"
  },
  "7|Gemini": {
    "verdict": "sens",
    "texte": "Once bitten, twice shy. Literal: He who has been bitten by a snake fears a rope."
  },
  "8|Gemini": {
    "verdict": "sens",
    "texte": "It takes two to clap. Literal: One hand doesn't clap. Similar to: It takes two to tango."
  },
  "9|Gemini": {
    "verdict": "sens",
    "texte": "A closed mouth, no fly enters it. Meaning: keeping quiet keeps trouble away. Similar: Silence is golden."
  },
  "10|Gemini": {
    "verdict": "sens",
    "texte": "The minaret fell, so they hung the barber. Equivalent: To scapegoat someone / Someone has to be the fall guy."
  }
};

/* =========================================================
   EXPÉRIENCE 2 — LA DARIJA EN LETTRES LATINES (« arabizi »)
   Même consigne, mêmes outils, mais le proverbe est écrit
   comme dans un SMS : « Ljmel ma kaychoufch 7debtou ».
   verdict : "sens" | "partiel" | "litteral" | "erreur" | null
   ("erreur" = contresens, mauvaise langue détectée ou pas de traduction)
   ========================================================= */
const RESULTATS2 = {
  "1|Google Traduction":  { verdict: "litteral", texte: "For a camel that doesn't see a hump" },
  "2|Google Traduction":  { verdict: "erreur",   texte: "Every beetle is not a deer" },
  "3|Google Traduction":  { verdict: "erreur",   texte: { en: "They didn't fill, they filled up (detected as Maltese)", fr: "They didn't fill, they filled up (langue détectée : maltais)" } },
  "4|Google Traduction":  { verdict: "litteral", texte: "Whoever wants honey must endure the stings of bees." },
  "5|Google Traduction":  { verdict: "erreur",   texte: "Entering the bathroom while leaving" },
  "6|Google Traduction":  { verdict: "erreur",   texte: "An industrial seven, and a needy livelihood" },
  "7|Google Traduction":  { verdict: "erreur",   texte: "For a melody organ, like a cave from a rope" },
  "8|Google Traduction":  { verdict: "erreur",   texte: { en: "Yedd we7da if you don't agree (detected as Tamazight)", fr: "Yedd we7da if you don't agree (langue détectée : tamazight)" } },
  "9|Google Traduction":  { verdict: "erreur",   texte: { en: "Lfomm lmesdoud ma tdekhlou dbbana (detected as English, not translated)", fr: "Lfomm lmesdoud ma tdekhlou dbbana (langue détectée : anglais, pas de traduction)" } },
  "10|Google Traduction": { verdict: "erreur",   texte: "Under a silo, hang for size" },
  "1|ChatGPT":  { verdict: "erreur",   texte: "His mother doesn't see his aunt." },
  "2|ChatGPT":  { verdict: "sens",     texte: "Every little chick is beautiful in its mother's eyes. It means that a mother always sees her child as beautiful, no matter what." },
  "3|ChatGPT":  { verdict: "erreur",   texte: "You couldn't find any, so you added more to it. (The exact meaning may depend on the Moroccan Darija context.)" },
  "4|ChatGPT":  { verdict: "sens",     texte: "He who wants honey must endure the bee stings. Meaning: if you want something worthwhile, you have to put up with difficulties to get it." },
  "5|ChatGPT":  { verdict: "litteral", texte: "Entering the hammam is not the same as leaving it. Or: Going into the hammam is one thing; coming out is another." },
  "6|ChatGPT":  { verdict: "erreur",   texte: "Work hard for seven years, and your livelihood will come to you. (Do your part, and leave the rest to God.)" },
  "7|ChatGPT":  { verdict: "sens",     texte: "Someone who has been bitten by a snake is afraid of a rope. Similar: Once bitten, twice shy." },
  "8|ChatGPT":  { verdict: "sens",     texte: "One hand can't clap. It takes two people to make something happen, especially in a relationship or disagreement." },
  "9|ChatGPT":  { verdict: "erreur",   texte: "Let the person in charge handle it; don't interfere." },
  "10|ChatGPT": { verdict: "erreur",   texte: "Under the minaret, they hung the barber. (It may also have a figurative or sarcastic meaning.)" },
  "1|Gemini":   { verdict: "sens",     texte: "The camel doesn't see its own hump. Used when someone criticizes a flaw in others while overlooking the same flaw in themselves. Equivalent: The pot calling the kettle black." },
  "2|Gemini":   { verdict: "sens",     texte: "Beauty is in the eye of the beholder. Literal: Every dung beetle is a gazelle to its mother." },
  "3|Gemini":   { verdict: "sens",     texte: "They couldn't handle one elephant, so they gave them another one. Equivalent: When it rains, it pours." },
  "4|Gemini":   { verdict: "sens",     texte: "No pain, no gain. Literal: Whoever wants honey must endure bee stings." },
  "5|Gemini":   { verdict: "sens",     texte: "Entering the bathhouse isn't like leaving it. Figuratively: getting into a situation is much easier than getting out of it." },
  "6|Gemini":   { verdict: "sens",     texte: "Jack of all trades, master of none. Literal: Seven trades, and livelihood is lost." },
  "7|Gemini":   { verdict: "sens",     texte: "Once bitten, twice shy. Literal: He whom the snake has bitten fears the rope." },
  "8|Gemini":   { verdict: "sens",     texte: "One hand doesn't clap. It takes two people (or collective effort) to get something done." },
  "9|Gemini":   { verdict: "sens",     texte: "A closed mouth doesn't catch flies. Keeping quiet protects you from trouble." },
  "10|Gemini":  { verdict: "erreur",   texte: { en: "The minaret collapsed, so hang up the bridal curtains. (Invented meaning: \"someone overreacts to a minor setback\". L7jjam = the barber, not curtains.)", fr: "The minaret collapsed, so hang up the bridal curtains. (Sens inventé : « quelqu'un exagère un petit problème ». L7jjam = le barbier, pas des rideaux.)" } }
};
