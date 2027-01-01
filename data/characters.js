// In-depth character profiles for the "Characters" page. Each profile carries
// 1–5 ratings (with the WHY for each), a character arc, strengths / weaknesses /
// fears, study questions, a famous-person / superhero comparison, three most-
// and three least-similar characters (cross-linked by id), and best quotes.
//
// This is the first batch of marquee characters across the Clans; the roster is
// designed to grow. Cross-link ids (mostSimilar / leastSimilar) must reference
// other character ids in this file — the app validates that at load.

export const CHARACTERS = [
  {
    id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader",
    era: "The Prophecies Begin – Omen of the Stars",
    tagline: "The kittypet who grows up to save the forest.",
    ratings: [
      { label: "Power", value: 4, why: "He has no supernatural gift. But he fulfills the founding prophecy and leads with nine lives, and his influence reaches across the whole saga." },
      { label: "Bravery", value: 5, why: "He charges at danger without hesitation, from facing Tigerstar to fighting Scourge in single combat. He never asks others to risk what he won't risk himself." },
      { label: "Strength", value: 4, why: "He is a formidable, agile fighter. His edge comes from tactics and heart, not raw size." },
      { label: "Leadership", value: 5, why: "He unites four rival Clans into LionClan against BloodClan. He leads by example, mercy, and trust, and his cats repay him with fierce devotion." },
      { label: "Loyalty", value: 5, why: "His loyalty to ThunderClan and to his friends is absolute. Loyalty to the spirit of the code shapes every choice he makes." }
    ],
    arc: "Rusty the kittypet gives up comfort for the wild. He proves himself to cats who distrust him and exposes Tigerclaw's treachery. He rises from apprentice to the leader who saves the forest. In the Great Battle he kills Tigerstar's spirit, then dies of his wounds. His life fulfills the prophecy that \"fire alone can save our Clan.\"",
    strengths: "Courage, compassion, fairness, and charisma. As an outsider, he also sees the Clan's flaws clearly.",
    weaknesses: "His idealism and trust can blind him. His openness to outsiders breeds resentment, and he can be slow to see threats close to home.",
    fears: "He fears failing his Clan and proving unworthy of the trust placed in a former kittypet. He also fears losing the cats he loves to the violence he fights.",
    studyQuestions: [
      "Firestar's kittypet past gives him strength, but it also makes other cats distrust him. How does the saga use that past to ask who belongs and what makes a cat worthy?",
      "Is Firestar's mercy ever a flaw? Consider how often he holds back from acting on his suspicions of Tigerstar.",
      "Firestar dies at the moment of victory. How does that death complete his arc, and what does the saga lose with its central hero?",
      "Compare how Firestar reads the warrior code with how Hollyleaf or Tigerstar reads it. What does the code mean to him?"
    ],
    famous: { name: "Aragorn (The Lord of the Rings)", why: "Aragorn seems a humble outsider, but he carries a hidden destiny. He rises through courage and mercy, not ambition. He unites divided peoples against a great evil and becomes a beloved king." },
    mostSimilar: [
      { id: "bluestar", why: "She is also a noble leader bound to a prophecy, and she sacrifices everything for the Clan." },
      { id: "graystripe", why: "He shares Firestar's warmth and courage, and both put devotion to friends above all." },
      { id: "crookedstar", why: "He is another noble, tragic leader who endures great loss while serving his Clan." }
    ],
    leastSimilar: [
      { id: "tigerstar", why: "Tigerstar is his mirror opposite. He brings ambition and cruelty where Firestar brings mercy and selflessness." },
      { id: "mapleshade", why: "Firestar turns pain into protection. Mapleshade turns it into vengeance." },
      { id: "yellowfang", why: "She is gruff, secretive, and burdened by hidden guilt. Firestar is open-hearted and clear." }
    ],
    quotes: [
      { quote: "Fireheart, you are the fire who will save ThunderClan.", context: "Bluestar says this to him as she dies in A Dangerous Path, naming the prophecy that defines his life." },
      { quote: "My warriors have only one life to lose and they are willing to give it up for their Clanmates. I'm no different. My place is beside them.", context: "Firestar answers Sandstorm in The Last Hope when she begs him not to risk his last life in battle." }
    ]
  },
  {
    id: "bluestar", name: "Bluestar", clan: "ThunderClan", role: "Leader",
    era: "Bluestar's Prophecy – A Dangerous Path",
    tagline: "The wise, grieving leader who gives up her kits for her Clan.",
    ratings: [
      { label: "Power", value: 4, why: "She is a revered leader with nine lives, and her decisions shape the forest for a generation. She has no special gift." },
      { label: "Bravery", value: 5, why: "She gives up her own kits to thwart Thistleclaw. She dies driving the lead dog of the pack over the gorge to save Fireheart and her Clan." },
      { label: "Strength", value: 3, why: "She is a capable warrior in her prime, but the saga meets her as she ages and declines." },
      { label: "Leadership", value: 5, why: "She guides ThunderClan wisely for years and recognizes Firestar's destiny. In the end, betrayal wears down her judgment." },
      { label: "Loyalty", value: 5, why: "Every sacrifice she makes is for ThunderClan. Loyalty to her Clan outweighs even motherhood, and the personal cost is terrible." }
    ],
    arc: "Bluefur begins as an idealistic young cat scarred by the deaths of her mother and sister. She gives up her kits to RiverClan so she can become deputy and block the brutal Thistleclaw. She rises to lead wisely, but Tigerclaw's betrayal undoes her at last. She declines into paranoia. A final, redemptive sacrifice restores her dignity in death.",
    strengths: "Wisdom, foresight, a strategic mind, and the capacity for profound sacrifice.",
    weaknesses: "She carries unbearable hidden grief. Her trust in Tigerclaw blinds her, and his betrayal shatters her faith and her mind.",
    fears: "She fears that her sacrifices were in vain and that StarClan has abandoned her. She also fears that she failed her Clan and her lost kits.",
    studyQuestions: [
      "Bluestar gives up her kits for her Clan. Does the saga want us to judge this as her greatest act of loyalty or as a tragic mistake?",
      "How does Bluestar's decline after Tigerclaw's betrayal complicate the saga's picture of strong leadership?",
      "Bluestar dies in a moment of restored clarity and sacrifice. Why does that matter?",
      "How does knowing her backstory from Bluestar's Prophecy change a reader's view of her choices in Into the Wild?"
    ],
    famous: { name: "King Lear", why: "Lear is a once-commanding ruler whose judgment unravels after betrayal and loss. He descends toward madness, then reaches a final, redemptive clarity." },
    mostSimilar: [
      { id: "firestar", why: "He is also a noble leader guided by prophecy, and sacrifice for the Clan defines him." },
      { id: "crookedstar", why: "He is a leader who endures devastating personal loss for duty, and that loss defines his life." },
      { id: "yellowfang", why: "Both are wise elders who carry secret grief and the weight of impossible choices." }
    ],
    leastSimilar: [
      { id: "tigerstar", why: "He is the betrayer whose treachery destroys her. He stands for ambition where she stands for sacrifice." },
      { id: "mapleshade", why: "Both lose their kits. Bluestar turns her grief inward, toward duty. Mapleshade turns hers to murder." },
      { id: "graystripe", why: "His warmth is uncomplicated. Her sorrow is heavy and secret." }
    ],
    quotes: [
      { quote: "My Clan is all I have now. I will give every breath in my body to serve it.", context: "Bluefur says this to Sunstar in Bluestar's Prophecy when he names her deputy, after she has given up her kits." }
    ]
  },
  {
    id: "graystripe", name: "Graystripe", clan: "ThunderClan", role: "Deputy / Warrior",
    era: "The Prophecies Begin – The Broken Code",
    tagline: "Firestar's loyal best friend, whose heart keeps defying the code.",
    ratings: [
      { label: "Power", value: 2, why: "He is an ordinary warrior with no special gift. But readers love him, and his steadiness is the emotional anchor of the saga." },
      { label: "Bravery", value: 4, why: "He returns to fight for ThunderClan in its darkest hours. He risks exile and danger for love and friendship." },
      { label: "Strength", value: 4, why: "He is a big, capable fighter, dependable in any battle line." },
      { label: "Leadership", value: 3, why: "He serves loyally as Firestar's deputy and twice as acting leader. But he tells Firestar he does not want to be a Clan leader." },
      { label: "Loyalty", value: 5, why: "He is utterly devoted to Firestar and to the cats he loves, even when love pulls him across Clan lines." }
    ],
    arc: "Graystripe is Firestar's first friend. He falls for Silverstream of RiverClan and loses her in childbirth. He follows his kits into RiverClan, then returns to ThunderClan. Across a long life he endures loss after loss. As an aging elder in Graystripe's Vow, he travels to the mountains and the old forest to find where he still belongs. He dies in The Broken Code of wounds Ashfur gives him in the Dark Forest.",
    strengths: "Warmth, humor, steadfast loyalty, and an open, loving heart.",
    weaknesses: "He is impulsive, and his heart leads him against the code. His loves cost him dearly, again and again.",
    fears: "He fears losing the cats he loves. As he ages, he fears outliving his world and his usefulness.",
    studyQuestions: [
      "Graystripe chooses love over the warrior code again and again. Does the saga endorse his choices or criticize them?",
      "How does Graystripe's long life let the saga explore aging and belonging in Graystripe's Vow?",
      "What does Graystripe's friendship with Firestar reveal about the value the series places on loyalty?"
    ],
    famous: { name: "Samwise Gamgee (The Lord of the Rings)", why: "Sam is the steadfast, warm-hearted best friend. His unwavering loyalty and ordinary decency anchor a hero's epic journey." },
    mostSimilar: [
      { id: "firestar", why: "Firestar is his closest friend. They share warmth, courage, and, above all, loyalty." },
      { id: "sandstorm", why: "She is also a dependable, loyal ThunderClan warrior with an open heart and steady decency." },
      { id: "bluestar", why: "She shares his deep loyalty to ThunderClan, though his heart is lighter than her burdened one." }
    ],
    leastSimilar: [
      { id: "tigerstar", why: "Graystripe is warm and selfless. Tigerstar is cold and ambitious." },
      { id: "mapleshade", why: "Both love across Clan lines. Graystripe heals, and Mapleshade turns to vengeance." },
      { id: "yellowfang", why: "He is open and good-humored. She is gruff, secretive, and weighed down by guilt." }
    ],
    quotes: [
      { quote: "I've had a good life. I've had great friends and loyal Clanmates. I've loved and been loved. And I've had kits that I'm proud of. A warrior can't ask for more than that.", context: "Graystripe says this as he accepts his death in A Light in the Mist." }
    ]
  },
  {
    id: "sandstorm", name: "Sandstorm", clan: "ThunderClan", role: "Warrior",
    era: "The Prophecies Begin – A Vision of Shadows",
    tagline: "Firestar's fierce, grounded mate and the practical conscience of ThunderClan.",
    ratings: [
      { label: "Power", value: 2, why: "She is an ordinary warrior, but an influential one. She is Firestar's mate and the mother of Leafpool and Squirrelflight." },
      { label: "Bravery", value: 4, why: "She is steady and fearless in battle and on the perilous quest to rebuild SkyClan." },
      { label: "Strength", value: 4, why: "She is a skilled, tenacious fighter and hunter, and her whole Clan respects her." },
      { label: "Leadership", value: 3, why: "She holds no leader's title, but she is a strong moral voice, and her counsel steadies Firestar." },
      { label: "Loyalty", value: 5, why: "Her loyalty to ThunderClan, to Firestar, and to her daughters never wavers." }
    ],
    arc: "At first Sandstorm scorns the kittypet Firepaw. She grows into his fiercely loyal mate and partner. She shares the quest to restore SkyClan and helps raise the next generation of heroes. She dies of an infected wound in The Apprentice's Quest, the first book of A Vision of Shadows. She is guiding her grandson Alderpaw toward SkyClan at the time.",
    strengths: "Practical sense, honesty, grit, and a clear moral compass.",
    weaknesses: "She is sharp-tongued and quick to judge, especially early on. Her bluntness can wound.",
    fears: "She fears harm to her family and her Clan. She fears being unable to protect the cats she loves.",
    studyQuestions: [
      "Sandstorm scorns Firepaw early on and is later devoted to him. How does that change trace a path from prejudice to partnership?",
      "How does Sandstorm's grounded nature balance Firestar's idealism?",
      "Sandstorm's death marks the passing of the founding generation. Why does that matter?"
    ],
    famous: { name: "Peggy Carter (Marvel)", why: "Peggy is a tough, principled, no-nonsense partner. Her grit and moral clarity make her the grounded equal of a celebrated hero." },
    mostSimilar: [
      { id: "graystripe", why: "He is also a loyal, dependable ThunderClan warrior with steady decency." },
      { id: "firestar", why: "He is her partner. They share courage, fairness, and devotion to the Clan." },
      { id: "yellowfang", why: "Both are blunt, sharp-tongued she-cats, and their gruffness hides deep loyalty." }
    ],
    leastSimilar: [
      { id: "mapleshade", why: "Sandstorm's loyalty keeps her grounded. Mapleshade's obsession consumes and destroys." },
      { id: "tigerstar", why: "Sandstorm serves honestly. Tigerstar deceives to feed his ambition." },
      { id: "crookedstar", why: "She is practical and steady. A curse haunts his tragic life." }
    ],
    quotes: [
      { quote: "I meant it when I said I wanted to come on this journey. But I want to share your mission. I want to understand why you need to help this Clan, and play an equal part in finding them.", context: "Sandstorm says this to Firestar in Firestar's Quest, about the journey to rebuild SkyClan." }
    ]
  },
  {
    id: "tigerstar", name: "Tigerstar", clan: "ShadowClan / Dark Forest", role: "Leader / Villain",
    era: "The Prophecies Begin – Omen of the Stars (and beyond, in death)",
    tagline: "The saga's model villain: ambition without conscience.",
    ratings: [
      { label: "Power", value: 5, why: "He dominates in life and in death. He leads ShadowClan and nearly conquers the forest. Later he is a head of the Dark Forest army that nearly destroys the Clans." },
      { label: "Bravery", value: 4, why: "He is fearless in battle and never flinches from violence. But his courage serves only himself." },
      { label: "Strength", value: 5, why: "He is physically magnificent, one of the largest and most powerful fighters in the saga." },
      { label: "Leadership", value: 4, why: "He commands through fear, charisma, and ruthlessness. He unites Clans and the dead under him, but his rule rests on terror." },
      { label: "Loyalty", value: 1, why: "He is loyal only to his own ambition. He betrays leader, Clan, and allies without hesitation." }
    ],
    arc: "Tigerstar starts as an ambitious warrior who murders his way toward the deputyship. Exiled, he becomes leader of ShadowClan and summons BloodClan, and Scourge kills him. As a vengeful Dark Forest spirit, he drives the plan for the Great Battle. There Firestar kills him a second time, and he vanishes forever.",
    strengths: "Strength, cunning, charisma, patience, and a total lack of restraint.",
    weaknesses: "Ambition and contempt for the code consume him. His ruthlessness isolates him. In the end it turns his own allies, and the evil he summons, against him.",
    fears: "He fears being powerless and irrelevant. He fears being thwarted by cats he considers beneath him, Firestar above all.",
    studyQuestions: [
      "Tigerstar uses the trust built into the warrior code to commit murder. How does the saga use him to criticize blind faith in rank?",
      "Does the saga give Tigerstar any sympathetic side, or is he a pure villain? Compare him with Mapleshade.",
      "Scourge, not Firestar, kills Tigerstar. What does it mean that the evil Tigerstar summoned is the thing that destroys him?",
      "Tigerstar leaves behind his sons and his name. How does the saga use that legacy to ask whether evil is inherited?"
    ],
    famous: { name: "Scar (The Lion King)", why: "Scar is charismatic and ruthlessly ambitious. He murders for power and rules through fear. The brutality and the allies he embraces are what undo him." },
    mostSimilar: [
      { id: "mapleshade", why: "She is a fellow Dark Forest villain. Her grievance also sours into patient, murderous vengeance." },
      { id: "crookedstar", why: "They share raw drive and ability. Crookedstar turns his toward his Clan, and Tigerstar turns his toward himself." },
      { id: "bluestar", why: "She nearly mirrors him in strength and in ambition to lead. Only her conscience and selflessness divide them." }
    ],
    leastSimilar: [
      { id: "firestar", why: "Firestar is his exact opposite and his nemesis. He answers Tigerstar's cruelty and ambition with mercy and selflessness." },
      { id: "graystripe", why: "Graystripe is warm, loyal, and selfless. Tigerstar is cold, treacherous, and self-interested." },
      { id: "sandstorm", why: "Sandstorm serves honestly and stays grounded. Tigerstar deceives and hungers for power." }
    ],
    quotes: [
      { quote: "I'm going to kill you, and kill you again. As many times as it takes for you to join StarClan forever. It's time for me to lead this Clan!", context: "Tigerclaw says this to Bluestar in Forest of Secrets as he tries to murder her." }
    ]
  },
  {
    id: "yellowfang", name: "Yellowfang", clan: "ShadowClan / ThunderClan", role: "Medicine Cat",
    era: "Yellowfang's Secret – Rising Storm (and beyond, in StarClan)",
    tagline: "The gruff healer who gives birth to a tyrant and helps bring him down.",
    ratings: [
      { label: "Power", value: 3, why: "She is an empath who feels the pain of others, and a gifted medicine cat with a strong connection to StarClan. Her gift is as much a burden as a power." },
      { label: "Bravery", value: 4, why: "She endures exile, secret motherhood, and the horror of opposing her own monstrous son, Brokenstar." },
      { label: "Strength", value: 2, why: "She is a healer, not a fighter, and she is often elderly when the saga meets her." },
      { label: "Leadership", value: 3, why: "She guides through wisdom and counsel, not command. Leaders trust her advice." },
      { label: "Loyalty", value: 5, why: "She devotes her last seasons to ThunderClan, the Clan that took her in, and to the code, even against her own kin." }
    ],
    arc: "Yellowfang is born with the burden of feeling the pain of others. She turns from warrior to medicine cat. In a forbidden love she bears the tyrant Brokenstar, and she must give him up. Exiled and broken, she finds refuge in ThunderClan. There she blinds Brokenstar in battle and later kills him with deathberries. She serves as medicine cat until she dies in the fire in Rising Storm.",
    strengths: "Empathy, wisdom, healing skill, blunt honesty, and hard-won resilience.",
    weaknesses: "She is gruff and secretive, walled off by guilt and grief. Her empathic gift exhausts and isolates her.",
    fears: "She fears the monster she gave birth to. She fears that her secrets and failures will destroy the cats she now protects.",
    studyQuestions: [
      "Yellowfang must oppose her own son. How does the saga use her to ask how far a parent is responsible for a child's evil?",
      "Yellowfang feels the pain of others. How does that gift shape her turn from warrior to healer?",
      "Why does Yellowfang's gruff exterior matter to the way the original arc first presents her?"
    ],
    famous: { name: "Professor Snape (Harry Potter)", why: "Snape is gruff, secretive, and seemingly harsh, and he carries hidden grief and guilt. His prickliness masks a deep, sacrificial loyalty." },
    mostSimilar: [
      { id: "bluestar", why: "She is also a wise elder she-cat who carries secret grief and the weight of giving up her kits." },
      { id: "sandstorm", why: "Both are blunt, sharp-tongued she-cats, and their gruffness hides fierce loyalty." },
      { id: "crookedstar", why: "Loss defines them both, and both must deal with the manipulations of darkness." }
    ],
    leastSimilar: [
      { id: "tigerstar", why: "She helps destroy the kind of tyranny he stands for. In Brokenstar, she also gave birth to a tyrant like him." },
      { id: "graystripe", why: "He is open and good-humored. She is guarded, gruff, and weighed down by guilt." },
      { id: "mapleshade", why: "Both are wronged mothers. Yellowfang turns to healing, and Mapleshade turns to murder." }
    ],
    quotes: [
      { quote: "He's our son now, is he? I have never been allowed to be his mother!", context: "Yellowfang says this to Raggedstar in Yellowfang's Secret, shortly before Brokentail kills him." }
    ]
  },
  {
    id: "crookedstar", name: "Crookedstar", clan: "RiverClan", role: "Leader",
    era: "Crookedstar's Promise – The Prophecies Begin",
    tagline: "The cursed leader whose greatness costs him everyone he loves.",
    ratings: [
      { label: "Power", value: 4, why: "He leads RiverClan for a long time and holds nine lives. But the Dark Forest bargain that shaped his rise casts a shadow over that power." },
      { label: "Bravery", value: 4, why: "He endures a lifetime of losses that Mapleshade claims as her revenge. In the end he defies her and refuses her hold over him." },
      { label: "Strength", value: 4, why: "He overcomes a shattered jaw and rejection to become a strong, capable warrior and leader." },
      { label: "Leadership", value: 4, why: "He guides RiverClan with dedication for many seasons. He earns his Clan's respect despite his private torment." },
      { label: "Loyalty", value: 5, why: "He is devoted to RiverClan above all. Mapleshade exploits that loyalty by taking everything else he loves." }
    ],
    arc: "Crookedstar is rejected as a disfigured kit. The Dark Forest spirit Mapleshade offers him greatness, and he promises to put his Clan above everything else. As a young warrior he learns what she is and breaks with her. He rises to lead RiverClan while the cats he loves die, and Mapleshade claims each loss as her revenge. After Silverstream dies, he tells Mapleshade she has lost. He dies of greencough and joins his family in StarClan.",
    strengths: "Resilience, devotion, perseverance, and a moral clarity he wins late and at great cost.",
    weaknesses: "After his rejection he hungers to feel worthy, and that hunger makes him easy to manipulate. He carries crushing guilt that isolates him.",
    fears: "He fears that he is worthless and unloved. He fears that his ambition has doomed everyone he cares for.",
    studyQuestions: [
      "Crookedstar's success turns out to be a curse. How does the saga show that achievement can be tragic?",
      "Mapleshade exploits Crookedstar's rejection and his hunger to feel worthy. What does that reveal about how evil works in the series?",
      "Is Crookedstar's late defiance of Mapleshade a true redemption? Why or why not?"
    ],
    famous: { name: "Doctor Faustus (Marlowe)", why: "Faustus trades, in effect, everything he loves for a promise of greatness. He reckons with the ruinous cost of the bargain too late." },
    mostSimilar: [
      { id: "bluestar", why: "She is a devoted leader who endures devastating personal loss for the Clan, and that loss defines her life." },
      { id: "firestar", why: "He is another noble, tragic leader of deep loyalty who suffers greatly while serving his Clan." },
      { id: "yellowfang", why: "Loss shapes them both, and so do the manipulations of darkness around them." }
    ],
    leastSimilar: [
      { id: "tigerstar", why: "Both are driven and capable. But Crookedstar gives his heart to his Clan, not to himself." },
      { id: "mapleshade", why: "She is his tormentor and his opposite. He resists the vengeance she lives for." },
      { id: "graystripe", why: "Graystripe stays light and warm through his losses. Crookedstar is cursed, guilt-ridden, and tragic." }
    ],
    quotes: [
      { quote: "I still have the cats that I loved. I know they are watching over me. You have nothing. And no one.", context: "Crookedstar says this to Mapleshade in Crookedstar's Promise, after she tells him his punishment is complete." }
    ]
  },
  {
    id: "mapleshade", name: "Mapleshade", clan: "Dark Forest", role: "Villain (spirit)",
    era: "Mapleshade's Vengeance – The Broken Code",
    tagline: "Grief turned monstrous: the patient planner of other cats' ruin.",
    ratings: [
      { label: "Power", value: 4, why: "She is one of the most patient and effective manipulators in the Dark Forest. She shapes the fates of cats across generations, Crookedstar above all." },
      { label: "Bravery", value: 3, why: "She is fearless in her vengeance. But it is the recklessness of a cat with nothing left to lose." },
      { label: "Strength", value: 3, why: "She is a capable fighter in life and a dangerous spirit in death. Her true weapon is manipulation, not force." },
      { label: "Leadership", value: 2, why: "She works through temptation and scheming, not command. She corrupts other cats; she does not lead them." },
      { label: "Loyalty", value: 1, why: "She is loyal only to her own grief and vengeance. She betrays and destroys without limit." }
    ],
    arc: "Mapleshade is a ThunderClan warrior exiled for a forbidden love. The drowning of her kits and her lover's betrayal break her. She turns her grief to murderous vengeance. In death she descends to the Dark Forest. There she festers into a patient evil that torments the living for generations, Crookedstar most cruelly of all.",
    strengths: "Patience, cunning, a relentless will, and a sharp sense of where other cats are wounded.",
    weaknesses: "Grief and vengeance consume her completely. She cannot heal, and she cannot see beyond the wrong done to her.",
    fears: "She fears that her suffering meant nothing. She fears that she will be forgotten and that the wrong done to her will go unavenged.",
    studyQuestions: [
      "Mapleshade is a villain with a truly sympathetic origin. How does the saga balance pity for her with condemnation?",
      "Mapleshade and Bluestar both lose their kits. Why does one turn to vengeance and the other to duty?",
      "What does Mapleshade's manipulation of Crookedstar reveal about how evil exploits pain in the saga?"
    ],
    famous: { name: "Medea (Euripides)", why: "Medea is a wronged, betrayed mother. Her grief over the destruction of her family sours into monstrous, all-consuming vengeance." },
    mostSimilar: [
      { id: "tigerstar", why: "He is a fellow Dark Forest villain. His grievance also becomes patient, murderous evil." },
      { id: "yellowfang", why: "Both are wronged mothers who lose their kits. Each is a dark mirror of the other's wound." },
      { id: "bluestar", why: "Both give up or lose their kits to tragedy. They respond in completely different ways." }
    ],
    leastSimilar: [
      { id: "firestar", why: "He turns pain into protection. She turns it into vengeance." },
      { id: "graystripe", why: "His love survives loss, and it heals. Her grief is vengeful, and it ruins." },
      { id: "sandstorm", why: "Sandstorm is grounded, loyal, and decent. Mapleshade's obsession consumes and destroys." }
    ],
    quotes: [
      { quote: "You have betrayed me and my kits. You will live to regret this day forever, ThunderClan, and that is a promise.", context: "Mapleshade says this in Mapleshade's Vengeance when ThunderClan exiles her and her kits." }
    ]
  }
];

export const CHARACTER_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));
