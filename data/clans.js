// Analysis of the Clans and major factions of the Warriors saga. Rendered on the
// "Clans" page. Each entry characterises a Clan's territory, temperament,
// values, strengths, flaws, notable leaders, and role across the saga. Each
// `quote` is a verbatim line from the books; `quoteSource` names the speaker
// and the book.

export const CLANS = [
  {
    key: "thunderclan", name: "ThunderClan", color: "#e07b39",
    territory: "Deciduous woodland. In the forest era it is dense oak and bramble forest; by the lake it is leafy woodland. The camp is a sandy ravine at first and later a stone hollow, an abandoned quarry.",
    prey: "Mice, voles, squirrels, and birds. ThunderClan cats hunt by stalking through thick undergrowth.",
    character: "ThunderClan is warm, fiercely loyal, and famous for helping other Clans, sometimes to the point of self-righteousness. It values compassion and the spirit of the warrior code over its letter. It also has a soft spot for outsiders, because a former kittypet led it to greatness.",
    values: "Loyalty, courage, and mercy. ThunderClan believes the code exists to protect the weak, not only to enforce rank.",
    strengths: "Its cats are adaptable fighters who use cover and cunning. The Clan welcomes new blood and new ideas, which keeps it strong across generations. It produces the saga's central heroes.",
    flaws: "ThunderClan is self-righteous and meddlesome, quick to believe it knows what is best for everyone. Its openness to outsiders breeds suspicion and division inside the Clan and resentment outside it.",
    notableLeaders: "Thunderstar (founder), Bluestar, Firestar, Bramblestar.",
    roleInSaga: "ThunderClan is the saga's home Clan and its moral center. Most of the protagonists, prophecies, and central conflicts run through it, from Firestar's rise to the impostor crisis of The Broken Code.",
    quote: "We live, not for ourselves, but for one another.",
    quoteSource: "Squirrelflight, in Darkness Within"
  },
  {
    key: "shadowclan", name: "ShadowClan", color: "#6f7d5e",
    territory: "Dark pine forest and marshland, shadowy, cold, and hard to hunt. The territory borders Twoleg places, which makes ShadowClan both worldly and wary.",
    prey: "Frogs, lizards, and the small prey of the pine floor and marsh. ShadowClan cats are known for eating what other cats won't.",
    character: "ShadowClan is proud, tough, and independent, and others easily cast it as the villain. Yet the saga shows again and again that it is as capable of loyalty and honor as any Clan. It endures hardship and distrust. Tyrants have led it (Brokenstar, the first Tigerstar). It has even disbanded and then rebuilt.",
    values: "Self-reliance, resilience, ambition, and fierce Clan pride.",
    strengths: "A harsh territory has hardened ShadowClan. Its cats are resilient and resourceful, and they make the difficult choices other Clans shrink from.",
    flaws: "ShadowClan falls easily to ambitious, tyrannical leaders and to the pull of lawless groups (Brokenstar, Darktail's Kin). Its own pride and the other Clans' prejudice keep it isolated.",
    notableLeaders: "Shadowstar (founder), Raggedstar, Brokenstar, Tigerstar (the first), Blackstar, Rowanstar, Tigerstar (the second).",
    roleInSaga: "ShadowClan is where the saga keeps testing ambition and resilience. It is the source of major villains. It is also the source of one of the saga's most moving redemption stories: its fall to Darktail and its rebuilding under the second Tigerstar.",
    quote: "ShadowClan will always be the dark heart of the forest.",
    quoteSource: "Blackstar, in Secrets of the Clans"
  },
  {
    key: "riverclan", name: "RiverClan", color: "#3f7fd6",
    territory: "Rivers, streams, reed beds, and an island: lush, well-fed, and bound by water. RiverClan cats are the saga's swimmers, at home where other cats fear to go.",
    prey: "Fish above all, along with water voles, shrews, and mice. This rich, reliable diet makes RiverClan comfortable and a little complacent.",
    character: "RiverClan loves comfort. It is somewhat aloof, self-sufficient, and proud of being different. A peaceable loner, River Ripple, founded it. The Clan keeps a half-step apart from the others and values its own ease and independence.",
    values: "Independence, self-sufficiency, comfort, and a quiet pride in being unlike the other Clans.",
    strengths: "No Clan matches RiverClan in and around water. It is well-fed, it holds up in hard seasons, and it can stand alone.",
    flaws: "Its aloofness shades into isolation and complacency. Its self-sufficiency can harden into a dangerous insularity, which Splashtail exploits disastrously in A Starless Clan.",
    notableLeaders: "Riverstar (founder), Crookedstar, Leopardstar, Mistystar.",
    roleInSaga: "RiverClan is the independent outlier, and its isolation becomes the central crisis of the most recent arc. It is home to tragic figures like Crookedstar and to Mothwing, the healer without faith.",
    quote: "RiverClan is like the river. Always flowing, yet never changing.",
    quoteSource: "Mudfur, in Crookedstar's Promise"
  },
  {
    key: "windclan", name: "WindClan", color: "#c7a23f",
    territory: "Open moorland: windswept hills, heather, and rabbit runs, with old tunnels beneath. WindClan lives exposed to sky and weather, and its cats are swift and lean.",
    prey: "Rabbits and hares. The fastest cats in the forest run them down across the open moor.",
    character: "WindClan is swift, proud, skittish, and intensely loyal to its own. It is the most insular of the Clans and the most easily wounded. Its open land makes it feel vulnerable, so it guards its borders and its pride jealously.",
    values: "Speed, loyalty, the freedom of the open moor, and a fierce, defensive Clan pride.",
    strengths: "WindClan has the fastest warriors in the forest. Its cats are deeply loyal and hardy in exposed country.",
    flaws: "WindClan is skittish, defensive, and quick to take offense. It is vulnerable to proud, guilt-ridden leadership (Onestar) and to manipulation, and it tends to turn inward.",
    notableLeaders: "Windstar (founder), Tallstar, Onestar, Harestar.",
    roleInSaga: "WindClan is the proud, defensive moor Clan. It is the source of the tragic Crowfeather and of Onestar, whose hidden son Darktail nearly destroys the Clans.",
    quote: "No matter what trials we must endure, WindClan will last forever.",
    quoteSource: "Tallstar, in Secrets of the Clans"
  },
  {
    key: "skyclan", name: "SkyClan", color: "#6fae5a",
    territory: "At first, the treetops and tall oaks of the old forest. Later, a river gorge far away. Finally, a home by the lake. SkyClan cats are leapers and climbers, at home in the air.",
    prey: "Birds, squirrels, and other tree prey, caught with huge leaps. That enormous spring is SkyClan's signature.",
    character: "SkyClan is resilient, adaptable, and twice reborn. It is the forgotten fifth Clan, banished and rebuilt, and its history is one of exile and return. It blends Clan tradition with outsider blood and unusual customs, such as the daylight warriors.",
    values: "Resilience, adaptability, inclusion, and the determination to endure and belong after being cast out.",
    strengths: "SkyClan cats leap and climb extraordinarily well. The Clan is adaptable and inclusive, and it survives repeated catastrophe and exile.",
    flaws: "SkyClan carries the burden of displacement and of being forgotten by the other Clans. Its blended, unusual nature breeds friction over what a true Clan should be.",
    notableLeaders: "Skystar / Clear Sky (founder), Cloudstar (the exile), Leafstar.",
    roleInSaga: "SkyClan is the fifth Clan, lost and then restored. It is banished in the deep past (Cloudstar's Journey), rebuilt by Firestar (Firestar's Quest), and brought to the lake in A Vision of Shadows. Its long arc is a reflection on exile, injustice, and belonging.",
    quote: "SkyClan will survive, without the help of ThunderClan.",
    quoteSource: "Cloudstar, in Cloudstar's Journey"
  },
  {
    key: "starclan", name: "StarClan", color: "#74b6d6",
    territory: "The night sky and an eternal, starlit hunting ground beyond death. The living reach it at the Moonpool and, in the forest era, at the Moonstone.",
    prey: "Endless and effortless. StarClan's hunting ground knows no hunger. It is paradise for the honored dead.",
    character: "StarClan is made up of the ancestral spirits of all the Clans. They guide the living through dreams, prophecy, and signs. They are wise but fallible. They are divided, and they are sometimes silent or wrong. As the saga goes on, it questions StarClan's authority and reliability more and more.",
    values: "Continuity, guidance, the spiritual authority behind the warrior code, and the bond between the living and the dead.",
    strengths: "StarClan grants prophecy, healing knowledge, and a leader's nine lives. It preserves the saga's memory and moral order.",
    flaws: "StarClan is fallible, divided, and limited. It is capable of injustice (it does nothing when the Clans drive SkyClan out), of silence (The Broken Code), and of powerlessness. The later saga asks whether it deserves the Clans' faith.",
    notableLeaders: "StarClan has no leader. It is made up of the honored dead of every Clan, from Bluestar to Spottedleaf to Firestar.",
    roleInSaga: "StarClan is the saga's spiritual order and its source of prophecy. More and more, it is also the target of the saga's deepest questions about faith, doubt, and authority.",
    quote: "Like the stars, we light your way when it grows dark. We know what is in your hearts and your dreams.",
    quoteSource: "Half Moon, in Moth Flight's Vision"
  },
  {
    key: "dark-forest", name: "The Dark Forest", color: "#8a4b4b",
    territory: "The Place of No Stars is a dark, rotting afterworld with no starlight, where the wicked dead linger and fade. It is the shadow twin of StarClan.",
    prey: "None. There is no prey here, and the dead feel no hunger. The Dark Forest is a place of decay, solitude, and endless resentment.",
    character: "The Dark Forest holds the saga's damned: murderers, tyrants, and the unrepentant. They do not fade peacefully. They scheme, they train the living in dreams, and they hunger to overthrow StarClan and the Clans. The spirit of Tigerstar is one of their chief leaders, and he drives the plan for the Great Battle.",
    values: "Ambition, vengeance, domination, and contempt for the warrior code. Each one twists a Clan virtue.",
    strengths: "Its corruption is patient and hard to detect. Its cats can reach the living and train them through dreams. It nearly destroys the Clans in the Great Battle.",
    flaws: "Hatred and mutual treachery bind the Dark Forest. In the end, the unity and sacrifice of the living and StarClan defeat it.",
    notableLeaders: "Tigerstar (the first), Mapleshade, Hawkfrost, Brokenstar, Ashfur.",
    roleInSaga: "The Dark Forest is the saga's store of evil and its great threat to the Clans' existence. It is the festering afterlife of the saga's villains. Its story peaks in the Great Battle (Omen of the Stars) and the impostor crisis (The Broken Code).",
    quote: "This is the Dark Forest. This is where you go if StarClan won't take you.",
    quoteSource: "Silverhawk, in Crookedstar's Promise"
  },
  {
    key: "tribe", name: "Tribe of Rushing Water", color: "#8f96a3",
    territory: "A cave behind a mountain waterfall, high in the peaks and far from the Clans. It is a harsh, beautiful place of stone and falling water.",
    prey: "Hawks, falcons, and eagles, along with the scarce small prey of the peaks. Prey-hunters make the catch, and cave-guards defend them from eagles. The Tribe divides its cats by these roles.",
    character: "The Tribe is an ancient mountain society that shares a deep ancestry with the Clans. It has its own customs, descriptive names, and spiritual order. The Tribe of Endless Hunting guides it, and a healer-leader called the Stoneteller leads it.",
    values: "Survival in a brutal land, cooperation by role (cave-guards and prey-hunters), and devotion to its own ancestors and prophecies.",
    strengths: "The Tribe is hardy and cooperative, and it is deeply rooted in its mountain home. It is a living link to the shared origins of all these cats.",
    flaws: "The Tribe is isolated and vulnerable to predators (Sharptooth) and rogues. Rigid roles bind it, and so do prophecies that can be misread.",
    notableLeaders: "The Stoneteller. The title passes down through generations of healer-leaders.",
    roleInSaga: "The Tribe is the saga's parallel society, and the Clans return to it as both a refuge and a trial. Deep ancestry binds it to the Clans, as Jayfeather's story reveals. It is also the site of Feathertail's sacrifice in The New Prophecy.",
    quote: "The Tribe and the Clans are like two trees that have grown around each other.",
    quoteSource: "Stoneteller, in Tawnypelt's Clan"
  }
];

export const CLAN_BY_KEY = Object.fromEntries(CLANS.map((c) => [c.key, c]));
