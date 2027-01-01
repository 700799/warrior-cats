// Curated "best of" categories — editorial lists that let the reader browse the
// saga by quality and flavour rather than by arc. Each category is a ranked list
// of book ids (best first) with a short blurb explaining why each book earns its
// place. These appear as special pills in the filter bar (after the arcs) and
// render a ranked, annotated list in the cloud.
//
// Ids must match book ids in data/books/*. The app validates this at load.

export const CATEGORIES = [
  {
    key: "top-rated",
    name: "Top 5 Rated",
    short: "★ Top 5",
    color: "#d9a13a",
    blurb: "The five books that fans and critics love most. These are the high points of the saga.",
    picks: [
      { id: "tpb-1-into-the-wild", note: "The beloved beginning and a near-perfect entry point. Its mystery, world-building, and heart launched a phenomenon." },
      { id: "se-bluestars-prophecy", note: "Widely held to be the finest Super Edition. It is a devastating tragedy that changes how the whole original arc reads." },
      { id: "oots-6-the-last-hope", note: "The monumental Dark Forest climax. It kills its central hero at the moment of victory, a payoff no reader forgets." },
      { id: "tbc-6-a-light-in-the-mist", note: "The bravest finale in the series. Bristlefrost sacrifices everything, and the Clans set out to change the warrior code itself." },
      { id: "tpb-3-forest-of-secrets", note: "The tightest, most satisfying book of the original arc. Here the Tigerclaw mystery finally breaks open." }
    ]
  },
  {
    key: "most-humorous",
    name: "Most Humorous",
    short: "😺 Funniest",
    color: "#6fae5a",
    blurb: "Lighter books, full of banter and warmth, with the saga's most charming character comedy.",
    picks: [
      { id: "tnp-1-midnight", note: "Squirrelpaw's unstoppable wit and the mismatched questing cats give this journey the liveliest banter in the series." },
      { id: "se-firestars-quest", note: "Firestar and Sandstorm's warm, teasing partnership makes this gentle quest the coziest book in the saga." },
      { id: "se-graystripes-vow", note: "Graystripe's good humor and the warmth of old friendships give this late-life tribute an easy, affectionate charm." },
      { id: "se-tallstars-revenge", note: "The road-trip friendship with easygoing Jake brings unexpected lightness to a story about vengeance." },
      { id: "asc-2-sky", note: "On the journey to find catmint, Nightheart and Sunbeam sneak off to steal food from a Twoleg festival. Their easy friendship lightens a tense book." }
    ]
  },
  {
    key: "most-suspenseful",
    name: "Most Suspenseful",
    short: "😱 Tense",
    color: "#c5544a",
    blurb: "Books of dread and slow-building menace, with the most heart-pounding climaxes in the saga.",
    picks: [
      { id: "tbc-1-lost-stars", note: "A masterclass in creeping wrongness. A trusted leader returns subtly, chillingly changed, and no cat can say how." },
      { id: "tpb-5-a-dangerous-path", note: "Tigerstar's dog-pack scheme and Bluestar's unraveling meet in a relentless race against time at the gorge." },
      { id: "oots-3-night-whispers", note: "Ivypaw trains by night among the murderous Dark Forest spirits, then agrees to spy on them. The tension never lets up." },
      { id: "tbc-5-the-place-of-no-stars", note: "The living enter the starless realm of the dead. It is an eerie, dread-filled descent to bring Squirrelflight and Bramblestar back." },
      { id: "asc-4-thunder", note: "A badly wounded Frostpaw slowly learns that Splashtail attacked her and plotted Reedwhisker's death. The book ends as he is named RiverClan's leader." }
    ]
  },
  {
    key: "most-unique",
    name: "Most Unique",
    short: "✦ Unique",
    color: "#8e5cc7",
    blurb: "The boldest experiments in form and idea. Each of these books does something the rest of the saga never tries.",
    picks: [
      { id: "oots-4-sign-of-the-moon", note: "Jayfeather travels back in time to live among the ancient cats who become the Tribe. It is the saga's most daring leap of imagination." },
      { id: "se-onestars-confession", note: "Onestar looks back over his life after his death, while StarClan decides his fate. The frame recasts a whole life and the origin of a villain." },
      { id: "se-tigerhearts-shadow", note: "Much of it takes place among city cats in a Twolegplace, a setting unlike any other in the saga." },
      { id: "pot-4-eclipse", note: "The villain's weapon is knowledge, not force. He uses a predicted eclipse to break the Clans' faith, a rare philosophical threat." },
      { id: "se-moth-flights-vision", note: "An origin story that invents a whole institution, the medicine cats. It traces their sacred vow to one cat's heartbreak." }
    ]
  },
  {
    key: "best-plot",
    name: "Best Plot",
    short: "✍ Best Plot",
    color: "#2f8fd6",
    blurb: "The most skillfully built stories, with tight mysteries, payoffs that land, and no loose ends.",
    picks: [
      { id: "pot-6-sunrise", note: "A plot that springs like a flawless trap. Every secret explodes at once, and the code destroys the cat most devoted to it." },
      { id: "tpb-6-the-darkest-hour", note: "Six books of Tigerstar's ambition pay off in a shocking, perfectly timed double climax against BloodClan." },
      { id: "tnp-3-dawn", note: "The Great Journey has a daring structure. It destroys the founding setting and sends the entire saga in a new direction." },
      { id: "se-crookedstars-promise", note: "A carefully built and cruel Faustian plot. The terms of the curse show themselves only as each loved one is taken." },
      { id: "avos-5-river-of-fire", note: "Three threads meet at the end: a fire in RiverClan's camp, the theft of Yarrowleaf's kits, and Tigerheart's return as Tigerstar to restore ShadowClan." }
    ]
  }
];

export const CATEGORY_BY_KEY = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]));
