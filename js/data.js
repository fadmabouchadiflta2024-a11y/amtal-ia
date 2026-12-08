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

const RESULTATS = {};
