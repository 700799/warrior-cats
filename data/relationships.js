// Per-book relationship graphs, keyed by book id. Rendered at the end of each
// book's drawer by js/graph.js. Kept decoupled from the arc data files so the
// long-form analyses stay untouched.
//
// Shape:
//   "<book-id>": {
//     nodes: [{ id, name, clan, role }],
//     links: [{ a, b, type }]   // type: family | mate | mentor | ally | rival
//   }
// For "mentor", the link is directional: a mentors b. Clan names must match
// keys in CLAN_STYLE (js/graph.js); unknown clans fall back to a neutral grey.

export const RELATIONSHIPS = {
  // ===================== THE PROPHECIES BEGIN =====================
  "tpb-1-into-the-wild": {
    nodes: [
      { id: "firepaw", name: "Firepaw", clan: "ThunderClan", role: "Apprentice (ex-kittypet)" },
      { id: "bluestar", name: "Bluestar", clan: "ThunderClan", role: "Leader" },
      { id: "graypaw", name: "Graypaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "ravenpaw", name: "Ravenpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "tigerclaw", name: "Tigerclaw", clan: "ThunderClan", role: "Warrior" },
      { id: "redtail", name: "Redtail", clan: "ThunderClan", role: "Deputy (slain)" },
      { id: "spottedleaf", name: "Spottedleaf", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "yellowfang", name: "Yellowfang", clan: "ShadowClan", role: "Medicine Cat (exiled)" },
      { id: "brokenstar", name: "Brokenstar", clan: "ShadowClan", role: "Leader (tyrant)" }
    ],
    links: [
      { a: "bluestar", b: "firepaw", type: "mentor" },
      { a: "firepaw", b: "graypaw", type: "ally" },
      { a: "firepaw", b: "ravenpaw", type: "ally" },
      { a: "tigerclaw", b: "ravenpaw", type: "mentor" },
      { a: "tigerclaw", b: "firepaw", type: "rival" },
      { a: "tigerclaw", b: "redtail", type: "rival" },
      { a: "firepaw", b: "spottedleaf", type: "ally" },
      { a: "firepaw", b: "yellowfang", type: "ally" },
      { a: "brokenstar", b: "yellowfang", type: "rival" }
    ]
  },
  "tpb-2-fire-and-ice": {
    nodes: [
      { id: "fireheart", name: "Fireheart", clan: "ThunderClan", role: "Warrior" },
      { id: "graystripe", name: "Graystripe", clan: "ThunderClan", role: "Warrior" },
      { id: "cinderpaw", name: "Cinderpaw", clan: "ThunderClan", role: "Apprentice (crippled)" },
      { id: "bluestar", name: "Bluestar", clan: "ThunderClan", role: "Leader" },
      { id: "tigerclaw", name: "Tigerclaw", clan: "ThunderClan", role: "Deputy" },
      { id: "silverstream", name: "Silverstream", clan: "RiverClan", role: "Warrior" }
    ],
    links: [
      { a: "fireheart", b: "graystripe", type: "ally" },
      { a: "fireheart", b: "cinderpaw", type: "mentor" },
      { a: "graystripe", b: "silverstream", type: "mate" },
      { a: "bluestar", b: "fireheart", type: "ally" },
      { a: "tigerclaw", b: "fireheart", type: "rival" },
      { a: "tigerclaw", b: "bluestar", type: "rival" }
    ]
  },
  "tpb-3-forest-of-secrets": {
    nodes: [
      { id: "fireheart", name: "Fireheart", clan: "ThunderClan", role: "Warrior" },
      { id: "graystripe", name: "Graystripe", clan: "ThunderClan", role: "Warrior" },
      { id: "bluestar", name: "Bluestar", clan: "ThunderClan", role: "Leader" },
      { id: "tigerclaw", name: "Tigerclaw", clan: "ThunderClan", role: "Deputy (exiled)" },
      { id: "cinderpaw", name: "Cinderpaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "silverstream", name: "Silverstream", clan: "RiverClan", role: "Warrior (dies)" },
      { id: "ravenpaw", name: "Ravenpaw", clan: "Loner / Rogue", role: "Loner (witness)" }
    ],
    links: [
      { a: "fireheart", b: "graystripe", type: "ally" },
      { a: "graystripe", b: "silverstream", type: "mate" },
      { a: "tigerclaw", b: "fireheart", type: "rival" },
      { a: "tigerclaw", b: "bluestar", type: "rival" },
      { a: "fireheart", b: "ravenpaw", type: "ally" },
      { a: "fireheart", b: "cinderpaw", type: "ally" }
    ]
  },
  "tpb-4-rising-storm": {
    nodes: [
      { id: "fireheart", name: "Fireheart", clan: "ThunderClan", role: "Deputy" },
      { id: "bluestar", name: "Bluestar", clan: "ThunderClan", role: "Leader (declining)" },
      { id: "cinderpelt", name: "Cinderpelt", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "cloudpaw", name: "Cloudpaw", clan: "ThunderClan", role: "Apprentice (kin)" },
      { id: "graystripe", name: "Graystripe", clan: "RiverClan", role: "Warrior (left ThunderClan)" },
      { id: "tigerclaw", name: "Tigerclaw", clan: "Loner / Rogue", role: "Exile, later ShadowClan leader" }
    ],
    links: [
      { a: "bluestar", b: "fireheart", type: "ally" },
      { a: "fireheart", b: "cloudpaw", type: "mentor" },
      { a: "fireheart", b: "cloudpaw", type: "family" },
      { a: "fireheart", b: "cinderpelt", type: "ally" },
      { a: "fireheart", b: "graystripe", type: "ally" },
      { a: "tigerclaw", b: "fireheart", type: "rival" }
    ]
  },
  "tpb-5-a-dangerous-path": {
    nodes: [
      { id: "fireheart", name: "Fireheart", clan: "ThunderClan", role: "Deputy" },
      { id: "bluestar", name: "Bluestar", clan: "ThunderClan", role: "Leader (dies)" },
      { id: "sandstorm", name: "Sandstorm", clan: "ThunderClan", role: "Warrior" },
      { id: "graystripe", name: "Graystripe", clan: "RiverClan", role: "Warrior (returns to ThunderClan)" },
      { id: "cinderpelt", name: "Cinderpelt", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Leader" }
    ],
    links: [
      { a: "bluestar", b: "fireheart", type: "ally" },
      { a: "fireheart", b: "sandstorm", type: "mate" },
      { a: "fireheart", b: "graystripe", type: "ally" },
      { a: "fireheart", b: "cinderpelt", type: "ally" },
      { a: "tigerstar", b: "fireheart", type: "rival" },
      { a: "tigerstar", b: "bluestar", type: "rival" }
    ]
  },
  "tpb-6-the-darkest-hour": {
    nodes: [
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" },
      { id: "graystripe", name: "Graystripe", clan: "ThunderClan", role: "Warrior, later deputy" },
      { id: "sandstorm", name: "Sandstorm", clan: "ThunderClan", role: "Warrior" },
      { id: "whitestorm", name: "Whitestorm", clan: "ThunderClan", role: "Deputy (slain)" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Leader of TigerClan" },
      { id: "scourge", name: "Scourge", clan: "BloodClan", role: "Leader" }
    ],
    links: [
      { a: "firestar", b: "graystripe", type: "ally" },
      { a: "firestar", b: "sandstorm", type: "mate" },
      { a: "firestar", b: "whitestorm", type: "ally" },
      { a: "tigerstar", b: "firestar", type: "rival" },
      { a: "scourge", b: "tigerstar", type: "rival" },
      { a: "scourge", b: "firestar", type: "rival" }
    ]
  },

  // ===================== THE NEW PROPHECY =====================
  "tnp-1-midnight": {
    nodes: [
      { id: "brambleclaw", name: "Brambleclaw", clan: "ThunderClan", role: "Warrior" },
      { id: "squirrelpaw", name: "Squirrelpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "leafpaw", name: "Leafpaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" },
      { id: "feathertail", name: "Feathertail", clan: "RiverClan", role: "Warrior" },
      { id: "stormfur", name: "Stormfur", clan: "RiverClan", role: "Warrior" },
      { id: "crowpaw", name: "Crowpaw", clan: "WindClan", role: "Apprentice" },
      { id: "tawnypelt", name: "Tawnypelt", clan: "ShadowClan", role: "Warrior" }
    ],
    links: [
      { a: "firestar", b: "squirrelpaw", type: "family" },
      { a: "firestar", b: "leafpaw", type: "family" },
      { a: "squirrelpaw", b: "leafpaw", type: "family" },
      { a: "brambleclaw", b: "squirrelpaw", type: "ally" },
      { a: "feathertail", b: "stormfur", type: "family" },
      { a: "brambleclaw", b: "feathertail", type: "ally" },
      { a: "brambleclaw", b: "crowpaw", type: "ally" },
      { a: "brambleclaw", b: "tawnypelt", type: "family" }
    ]
  },
  "tnp-2-moonrise": {
    nodes: [
      { id: "feathertail", name: "Feathertail", clan: "RiverClan", role: "Warrior (dies)" },
      { id: "stormfur", name: "Stormfur", clan: "RiverClan", role: "Warrior" },
      { id: "crowpaw", name: "Crowpaw", clan: "WindClan", role: "Apprentice" },
      { id: "brambleclaw", name: "Brambleclaw", clan: "ThunderClan", role: "Warrior" },
      { id: "squirrelpaw", name: "Squirrelpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "brook", name: "Brook", clan: "Tribe", role: "Prey-hunter" },
      { id: "stoneteller", name: "Stoneteller", clan: "Tribe", role: "Healer-leader" }
    ],
    links: [
      { a: "feathertail", b: "stormfur", type: "family" },
      { a: "feathertail", b: "crowpaw", type: "mate" },
      { a: "stormfur", b: "brook", type: "mate" },
      { a: "brambleclaw", b: "squirrelpaw", type: "ally" },
      { a: "stoneteller", b: "brook", type: "ally" },
      { a: "brambleclaw", b: "feathertail", type: "ally" }
    ]
  },
  "tnp-3-dawn": {
    nodes: [
      { id: "brambleclaw", name: "Brambleclaw", clan: "ThunderClan", role: "Warrior" },
      { id: "squirrelpaw", name: "Squirrelpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "leafpaw", name: "Leafpaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" },
      { id: "graystripe", name: "Graystripe", clan: "ThunderClan", role: "Deputy (captured)" },
      { id: "crowpaw", name: "Crowpaw", clan: "WindClan", role: "Apprentice" },
      { id: "tawnypelt", name: "Tawnypelt", clan: "ShadowClan", role: "Warrior" }
    ],
    links: [
      { a: "firestar", b: "squirrelpaw", type: "family" },
      { a: "firestar", b: "leafpaw", type: "family" },
      { a: "firestar", b: "graystripe", type: "ally" },
      { a: "brambleclaw", b: "squirrelpaw", type: "ally" },
      { a: "brambleclaw", b: "crowpaw", type: "ally" },
      { a: "brambleclaw", b: "tawnypelt", type: "family" }
    ]
  },
  "tnp-4-starlight": {
    nodes: [
      { id: "brambleclaw", name: "Brambleclaw", clan: "ThunderClan", role: "Warrior" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Warrior" },
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" },
      { id: "crowfeather", name: "Crowfeather", clan: "WindClan", role: "Warrior" },
      { id: "hawkfrost", name: "Hawkfrost", clan: "RiverClan", role: "Warrior" }
    ],
    links: [
      { a: "brambleclaw", b: "squirrelflight", type: "mate" },
      { a: "leafpool", b: "crowfeather", type: "mate" },
      { a: "firestar", b: "squirrelflight", type: "family" },
      { a: "firestar", b: "leafpool", type: "family" },
      { a: "hawkfrost", b: "brambleclaw", type: "family" },
      { a: "hawkfrost", b: "squirrelflight", type: "rival" }
    ]
  },
  "tnp-5-twilight": {
    nodes: [
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "cinderpelt", name: "Cinderpelt", clan: "ThunderClan", role: "Medicine Cat (dies)" },
      { id: "sorreltail", name: "Sorreltail", clan: "ThunderClan", role: "Queen" },
      { id: "brambleclaw", name: "Brambleclaw", clan: "ThunderClan", role: "Warrior" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Warrior" },
      { id: "crowfeather", name: "Crowfeather", clan: "WindClan", role: "Warrior" },
      { id: "hawkfrost", name: "Hawkfrost", clan: "RiverClan", role: "Warrior" }
    ],
    links: [
      { a: "cinderpelt", b: "leafpool", type: "mentor" },
      { a: "cinderpelt", b: "sorreltail", type: "ally" },
      { a: "leafpool", b: "crowfeather", type: "mate" },
      { a: "brambleclaw", b: "squirrelflight", type: "ally" },
      { a: "hawkfrost", b: "brambleclaw", type: "family" },
      { a: "hawkfrost", b: "squirrelflight", type: "rival" }
    ]
  },
  "tnp-6-sunset": {
    nodes: [
      { id: "brambleclaw", name: "Brambleclaw", clan: "ThunderClan", role: "Deputy" },
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Warrior" },
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "crowfeather", name: "Crowfeather", clan: "WindClan", role: "Warrior" },
      { id: "hawkfrost", name: "Hawkfrost", clan: "RiverClan", role: "Warrior (slain)" },
      { id: "tigerstar", name: "Tigerstar", clan: "Dark Forest", role: "Spirit (father)" }
    ],
    links: [
      { a: "tigerstar", b: "brambleclaw", type: "family" },
      { a: "tigerstar", b: "hawkfrost", type: "family" },
      { a: "hawkfrost", b: "brambleclaw", type: "rival" },
      { a: "hawkfrost", b: "firestar", type: "rival" },
      { a: "brambleclaw", b: "firestar", type: "ally" },
      { a: "brambleclaw", b: "squirrelflight", type: "mate" },
      { a: "leafpool", b: "crowfeather", type: "mate" }
    ]
  },

  // ===================== POWER OF THREE =====================
  "pot-1-the-sight": {
    nodes: [
      { id: "jaypaw", name: "Jaypaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "lionpaw", name: "Lionpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "hollypaw", name: "Hollypaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Warrior ('mother')" },
      { id: "brambleclaw", name: "Brambleclaw", clan: "ThunderClan", role: "Deputy" },
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" }
    ],
    links: [
      { a: "jaypaw", b: "lionpaw", type: "family" },
      { a: "lionpaw", b: "hollypaw", type: "family" },
      { a: "jaypaw", b: "hollypaw", type: "family" },
      { a: "squirrelflight", b: "jaypaw", type: "family" },
      { a: "brambleclaw", b: "squirrelflight", type: "mate" },
      { a: "leafpool", b: "jaypaw", type: "mentor" },
      { a: "firestar", b: "squirrelflight", type: "family" }
    ]
  },
  "pot-2-dark-river": {
    nodes: [
      { id: "jaypaw", name: "Jaypaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "lionpaw", name: "Lionpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "hollypaw", name: "Hollypaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "heathertail", name: "Heatherpaw", clan: "WindClan", role: "Apprentice" },
      { id: "tigerstar", name: "Tigerstar", clan: "Dark Forest", role: "Spirit (dark mentor)" }
    ],
    links: [
      { a: "jaypaw", b: "lionpaw", type: "family" },
      { a: "lionpaw", b: "hollypaw", type: "family" },
      { a: "jaypaw", b: "hollypaw", type: "family" },
      { a: "lionpaw", b: "heathertail", type: "ally" },
      { a: "tigerstar", b: "lionpaw", type: "mentor" }
    ]
  },
  "pot-3-outcast": {
    nodes: [
      { id: "jaypaw", name: "Jaypaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "lionpaw", name: "Lionpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "hollypaw", name: "Hollypaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "tawnypelt", name: "Tawnypelt", clan: "ShadowClan", role: "Warrior" },
      { id: "stormfur", name: "Stormfur", clan: "Tribe", role: "Former RiverClan warrior" },
      { id: "brook", name: "Brook", clan: "Tribe", role: "Prey-hunter" }
    ],
    links: [
      { a: "jaypaw", b: "lionpaw", type: "family" },
      { a: "lionpaw", b: "hollypaw", type: "family" },
      { a: "jaypaw", b: "hollypaw", type: "family" },
      { a: "stormfur", b: "brook", type: "mate" },
      { a: "lionpaw", b: "tawnypelt", type: "ally" },
      { a: "jaypaw", b: "stormfur", type: "ally" }
    ]
  },
  "pot-4-eclipse": {
    nodes: [
      { id: "jaypaw", name: "Jaypaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "lionpaw", name: "Lionpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "hollypaw", name: "Hollypaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "ashfur", name: "Ashfur", clan: "ThunderClan", role: "Warrior" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Warrior" },
      { id: "sol", name: "Sol", clan: "Loner / Rogue", role: "Manipulator" }
    ],
    links: [
      { a: "jaypaw", b: "lionpaw", type: "family" },
      { a: "lionpaw", b: "hollypaw", type: "family" },
      { a: "jaypaw", b: "hollypaw", type: "family" },
      { a: "ashfur", b: "lionpaw", type: "mentor" },
      { a: "ashfur", b: "squirrelflight", type: "rival" },
      { a: "sol", b: "hollypaw", type: "rival" }
    ]
  },
  "pot-5-long-shadows": {
    nodes: [
      { id: "hollyleaf", name: "Hollyleaf", clan: "ThunderClan", role: "Warrior" },
      { id: "jayfeather", name: "Jayfeather", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "lionblaze", name: "Lionblaze", clan: "ThunderClan", role: "Warrior" },
      { id: "ashfur", name: "Ashfur", clan: "ThunderClan", role: "Warrior (slain)" },
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "sol", name: "Sol", clan: "Loner / Rogue", role: "Manipulator" },
      { id: "blackstar", name: "Blackstar", clan: "ShadowClan", role: "Leader" }
    ],
    links: [
      { a: "hollyleaf", b: "jayfeather", type: "family" },
      { a: "jayfeather", b: "lionblaze", type: "family" },
      { a: "hollyleaf", b: "lionblaze", type: "family" },
      { a: "hollyleaf", b: "ashfur", type: "rival" },
      { a: "leafpool", b: "hollyleaf", type: "family" },
      { a: "sol", b: "blackstar", type: "rival" }
    ]
  },
  "pot-6-sunrise": {
    nodes: [
      { id: "hollyleaf", name: "Hollyleaf", clan: "ThunderClan", role: "Warrior (flees)" },
      { id: "jayfeather", name: "Jayfeather", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "lionblaze", name: "Lionblaze", clan: "ThunderClan", role: "Warrior" },
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Medicine Cat (true mother)" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Warrior (foster)" },
      { id: "crowfeather", name: "Crowfeather", clan: "WindClan", role: "Warrior (father)" }
    ],
    links: [
      { a: "leafpool", b: "crowfeather", type: "mate" },
      { a: "leafpool", b: "hollyleaf", type: "family" },
      { a: "crowfeather", b: "hollyleaf", type: "family" },
      { a: "hollyleaf", b: "jayfeather", type: "family" },
      { a: "hollyleaf", b: "lionblaze", type: "family" },
      { a: "squirrelflight", b: "hollyleaf", type: "family" },
      { a: "hollyleaf", b: "leafpool", type: "rival" }
    ]
  },

  // ===================== OMEN OF THE STARS =====================
  "oots-1-the-fourth-apprentice": {
    nodes: [
      { id: "dovepaw", name: "Dovepaw", clan: "ThunderClan", role: "Apprentice (the Third)" },
      { id: "ivypaw", name: "Ivypaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "jayfeather", name: "Jayfeather", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "lionblaze", name: "Lionblaze", clan: "ThunderClan", role: "Warrior" },
      { id: "cinderheart", name: "Cinderheart", clan: "ThunderClan", role: "Warrior (Ivypaw's mentor)" },
      { id: "whitewing", name: "Whitewing", clan: "ThunderClan", role: "Warrior (mother)" }
    ],
    links: [
      { a: "dovepaw", b: "ivypaw", type: "family" },
      { a: "whitewing", b: "dovepaw", type: "family" },
      { a: "whitewing", b: "ivypaw", type: "family" },
      { a: "jayfeather", b: "lionblaze", type: "family" },
      { a: "lionblaze", b: "dovepaw", type: "mentor" },
      { a: "dovepaw", b: "ivypaw", type: "rival" },
      { a: "cinderheart", b: "ivypaw", type: "mentor" }
    ]
  },
  "oots-2-fading-echoes": {
    nodes: [
      { id: "ivypaw", name: "Ivypaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "dovepaw", name: "Dovepaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" },
      { id: "briarlight", name: "Briarlight", clan: "ThunderClan", role: "Warrior (paralyzed)" },
      { id: "tigerstar", name: "Tigerstar", clan: "Dark Forest", role: "Spirit (dark trainer)" },
      { id: "hawkfrost", name: "Hawkfrost", clan: "Dark Forest", role: "Spirit (dark trainer)" },
      { id: "russetfur", name: "Russetfur", clan: "ShadowClan", role: "Deputy (slain)" }
    ],
    links: [
      { a: "dovepaw", b: "ivypaw", type: "family" },
      { a: "tigerstar", b: "ivypaw", type: "mentor" },
      { a: "hawkfrost", b: "ivypaw", type: "mentor" },
      { a: "firestar", b: "russetfur", type: "rival" },
      { a: "tigerstar", b: "hawkfrost", type: "family" },
      { a: "firestar", b: "briarlight", type: "ally" }
    ]
  },
  "oots-3-night-whispers": {
    nodes: [
      { id: "ivypaw", name: "Ivypaw", clan: "ThunderClan", role: "Apprentice (turns spy)" },
      { id: "dovepaw", name: "Dovepaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "jayfeather", name: "Jayfeather", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "flametail", name: "Flametail", clan: "ShadowClan", role: "Medicine Cat (drowns)" },
      { id: "tigerheart", name: "Tigerheart", clan: "ShadowClan", role: "Warrior" },
      { id: "tawnypelt", name: "Tawnypelt", clan: "ShadowClan", role: "Warrior (mother)" },
      { id: "tigerstar", name: "Tigerstar", clan: "Dark Forest", role: "Spirit" }
    ],
    links: [
      { a: "dovepaw", b: "ivypaw", type: "family" },
      { a: "dovepaw", b: "tigerheart", type: "mate" },
      { a: "jayfeather", b: "flametail", type: "ally" },
      { a: "tawnypelt", b: "flametail", type: "family" },
      { a: "tawnypelt", b: "tigerheart", type: "family" },
      { a: "tigerstar", b: "ivypaw", type: "rival" }
    ]
  },
  "oots-4-sign-of-the-moon": {
    nodes: [
      { id: "jayfeather", name: "Jayfeather", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "lionblaze", name: "Lionblaze", clan: "ThunderClan", role: "Warrior" },
      { id: "dovewing", name: "Dovewing", clan: "ThunderClan", role: "Warrior" },
      { id: "halfmoon", name: "Half Moon", clan: "Tribe", role: "Ancient cat (love, first Stoneteller)" },
      { id: "stoneteller", name: "Stoneteller", clan: "Tribe", role: "Healer-leader (dies)" }
    ],
    links: [
      { a: "jayfeather", b: "lionblaze", type: "family" },
      { a: "jayfeather", b: "halfmoon", type: "mate" },
      { a: "jayfeather", b: "stoneteller", type: "rival" },
      { a: "jayfeather", b: "dovewing", type: "ally" }
    ]
  },
  "oots-5-the-forgotten-warrior": {
    nodes: [
      { id: "hollyleaf", name: "Hollyleaf", clan: "ThunderClan", role: "Warrior (returned)" },
      { id: "jayfeather", name: "Jayfeather", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "lionblaze", name: "Lionblaze", clan: "ThunderClan", role: "Warrior" },
      { id: "ivypool", name: "Ivypool", clan: "ThunderClan", role: "Warrior (spy)" },
      { id: "dovewing", name: "Dovewing", clan: "ThunderClan", role: "Warrior" },
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Warrior (mother)" },
      { id: "sol", name: "Sol", clan: "Loner / Rogue", role: "Manipulator" }
    ],
    links: [
      { a: "hollyleaf", b: "jayfeather", type: "family" },
      { a: "hollyleaf", b: "lionblaze", type: "family" },
      { a: "leafpool", b: "hollyleaf", type: "family" },
      { a: "dovewing", b: "ivypool", type: "family" },
      { a: "sol", b: "hollyleaf", type: "rival" }
    ]
  },
  "oots-6-the-last-hope": {
    nodes: [
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader (dies)" },
      { id: "bramblestar", name: "Brambleclaw", clan: "ThunderClan", role: "Deputy → Leader" },
      { id: "hollyleaf", name: "Hollyleaf", clan: "ThunderClan", role: "Warrior (dies)" },
      { id: "ivypool", name: "Ivypool", clan: "ThunderClan", role: "Warrior (spy)" },
      { id: "tigerstar", name: "Tigerstar", clan: "Dark Forest", role: "Spirit leader" },
      { id: "hawkfrost", name: "Hawkfrost", clan: "Dark Forest", role: "Spirit" }
    ],
    links: [
      { a: "firestar", b: "tigerstar", type: "rival" },
      { a: "tigerstar", b: "bramblestar", type: "family" },
      { a: "tigerstar", b: "hawkfrost", type: "family" },
      { a: "hawkfrost", b: "hollyleaf", type: "rival" },
      { a: "hollyleaf", b: "ivypool", type: "ally" },
      { a: "firestar", b: "bramblestar", type: "ally" }
    ]
  },

  // ===================== DAWN OF THE CLANS (prequel) =====================
  "dotc-1-the-sun-trail": {
    nodes: [
      { id: "graywing", name: "Gray Wing", clan: "Moor Group", role: "Settler (protagonist)" },
      { id: "clearsky", name: "Clear Sky", clan: "Forest Group", role: "Settler (brother)" },
      { id: "tallshadow", name: "Tall Shadow", clan: "Moor Group", role: "Leader of travelers" },
      { id: "turtletail", name: "Turtle Tail", clan: "Moor Group", role: "Settler (loves Gray Wing)" },
      { id: "storm", name: "Storm", clan: "Loner / Rogue", role: "Rogue (Thunder's mother, dies)" },
      { id: "shadedmoss", name: "Shaded Moss", clan: "Mountain Cats", role: "First leader (dies)" },
      { id: "quietrain", name: "Quiet Rain", clan: "Mountain Cats", role: "Mother (stays)" }
    ],
    links: [
      { a: "graywing", b: "clearsky", type: "family" },
      { a: "quietrain", b: "graywing", type: "family" },
      { a: "quietrain", b: "clearsky", type: "family" },
      { a: "clearsky", b: "storm", type: "mate" },
      { a: "graywing", b: "turtletail", type: "ally" },
      { a: "tallshadow", b: "graywing", type: "ally" },
      { a: "shadedmoss", b: "tallshadow", type: "ally" }
    ]
  },
  "dotc-2-thunder-rising": {
    nodes: [
      { id: "thunder", name: "Thunder", clan: "Moor Group", role: "Young cat (moor, then forest)" },
      { id: "clearsky", name: "Clear Sky", clan: "Forest Group", role: "Forest leader (father)" },
      { id: "graywing", name: "Gray Wing", clan: "Moor Group", role: "Moor leader (foster father)" },
      { id: "storm", name: "Storm", clan: "Loner / Rogue", role: "Mother (dead)" },
      { id: "turtletail", name: "Turtle Tail", clan: "Moor Group", role: "Gray Wing's mate" }
    ],
    links: [
      { a: "clearsky", b: "thunder", type: "family" },
      { a: "clearsky", b: "thunder", type: "rival" },
      { a: "graywing", b: "thunder", type: "family" },
      { a: "clearsky", b: "storm", type: "mate" },
      { a: "storm", b: "thunder", type: "family" },
      { a: "graywing", b: "turtletail", type: "mate" }
    ]
  },
  "dotc-3-the-first-battle": {
    nodes: [
      { id: "graywing", name: "Gray Wing", clan: "Moor Group", role: "Settler" },
      { id: "clearsky", name: "Clear Sky", clan: "Forest Group", role: "Forest leader" },
      { id: "thunder", name: "Thunder", clan: "Moor Group", role: "Young cat" },
      { id: "tallshadow", name: "Tall Shadow", clan: "Moor Group", role: "Leader" },
      { id: "turtletail", name: "Turtle Tail", clan: "Moor Group", role: "Settler (dies)" },
      { id: "riverripple", name: "River Ripple", clan: "River Group", role: "Loner of the river" }
    ],
    links: [
      { a: "graywing", b: "clearsky", type: "family" },
      { a: "graywing", b: "clearsky", type: "rival" },
      { a: "clearsky", b: "thunder", type: "family" },
      { a: "graywing", b: "turtletail", type: "mate" },
      { a: "tallshadow", b: "graywing", type: "ally" },
      { a: "graywing", b: "thunder", type: "family" },
      { a: "thunder", b: "riverripple", type: "ally" }
    ]
  },
  "dotc-4-the-blazing-star": {
    nodes: [
      { id: "graywing", name: "Gray Wing", clan: "Moor Group", role: "Settler" },
      { id: "clearsky", name: "Clear Sky", clan: "Forest Group", role: "Forest leader (driven out)" },
      { id: "thunder", name: "Thunder", clan: "Moor Group", role: "Young cat" },
      { id: "petal", name: "Petal", clan: "Forest Group", role: "Forest cat (dies of the sickness)" },
      { id: "starflower", name: "Star Flower", clan: "Loner / Rogue", role: "One Eye's daughter" },
      { id: "oneeye", name: "One Eye", clan: "Loner / Rogue", role: "Rogue tyrant (killed)" }
    ],
    links: [
      { a: "graywing", b: "clearsky", type: "family" },
      { a: "clearsky", b: "thunder", type: "family" },
      { a: "starflower", b: "thunder", type: "mate" },
      { a: "oneeye", b: "starflower", type: "family" },
      { a: "oneeye", b: "clearsky", type: "rival" },
      { a: "oneeye", b: "graywing", type: "rival" },
      { a: "petal", b: "clearsky", type: "ally" }
    ]
  },
  "dotc-5-a-forest-divided": {
    nodes: [
      { id: "graywing", name: "Gray Wing", clan: "Moor Group", role: "Settler (pines, then moor)" },
      { id: "clearsky", name: "Clear Sky", clan: "Forest Group", role: "Forest leader" },
      { id: "starflower", name: "Star Flower", clan: "Forest Group", role: "Clear Sky's mate (seized)" },
      { id: "thunder", name: "Thunder", clan: "Forest Group", role: "Leader of a new camp" },
      { id: "quietrain", name: "Quiet Rain", clan: "Mountain Cats", role: "Mother (reunites, dies)" },
      { id: "windrunner", name: "Wind Runner", clan: "Moor Group", role: "Moor leader" },
      { id: "riverripple", name: "River Ripple", clan: "River Group", role: "River leader" },
      { id: "tallshadow", name: "Tall Shadow", clan: "Pine Group", role: "Pine leader" },
      { id: "slash", name: "Slash", clan: "Loner / Rogue", role: "Rogue spy" }
    ],
    links: [
      { a: "graywing", b: "clearsky", type: "family" },
      { a: "quietrain", b: "graywing", type: "family" },
      { a: "quietrain", b: "clearsky", type: "family" },
      { a: "clearsky", b: "thunder", type: "family" },
      { a: "clearsky", b: "starflower", type: "mate" },
      { a: "slash", b: "starflower", type: "rival" },
      { a: "graywing", b: "windrunner", type: "ally" },
      { a: "graywing", b: "tallshadow", type: "ally" },
      { a: "graywing", b: "riverripple", type: "ally" }
    ]
  },
  "dotc-6-path-of-stars": {
    nodes: [
      { id: "graywing", name: "Gray Wing", clan: "WindClan", role: "Founder (dies, names Clans)" },
      { id: "thunderstar", name: "Thunder", clan: "ThunderClan", role: "Leader" },
      { id: "skystar", name: "Clear Sky", clan: "SkyClan", role: "Leader (brother)" },
      { id: "starflower", name: "Star Flower", clan: "SkyClan", role: "Clear Sky's mate (hostage)" },
      { id: "windstar", name: "Wind Runner", clan: "WindClan", role: "Leader" },
      { id: "riverstar", name: "River Ripple", clan: "RiverClan", role: "Leader" },
      { id: "shadowstar", name: "Tall Shadow", clan: "ShadowClan", role: "Leader" },
      { id: "slash", name: "Slash", clan: "Loner / Rogue", role: "Rogue leader" }
    ],
    links: [
      { a: "graywing", b: "skystar", type: "family" },
      { a: "graywing", b: "thunderstar", type: "family" },
      { a: "skystar", b: "thunderstar", type: "family" },
      { a: "skystar", b: "starflower", type: "mate" },
      { a: "slash", b: "skystar", type: "rival" },
      { a: "slash", b: "graywing", type: "rival" },
      { a: "graywing", b: "windstar", type: "ally" },
      { a: "graywing", b: "riverstar", type: "ally" },
      { a: "graywing", b: "shadowstar", type: "ally" }
    ]
  },

  // ===================== A VISION OF SHADOWS =====================
  "avos-1-the-apprentices-quest": {
    nodes: [
      { id: "alderpaw", name: "Alderpaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "bramblestar", name: "Bramblestar", clan: "ThunderClan", role: "Leader (father)" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Deputy (mother)" },
      { id: "sandstorm", name: "Sandstorm", clan: "ThunderClan", role: "Elder (dies on the quest)" },
      { id: "needlepaw", name: "Needlepaw", clan: "ShadowClan", role: "Apprentice" },
      { id: "twigkit", name: "Twigkit", clan: "ThunderClan", role: "Found kit" },
      { id: "violetkit", name: "Violetkit", clan: "ShadowClan", role: "Found kit" }
    ],
    links: [
      { a: "bramblestar", b: "alderpaw", type: "family" },
      { a: "squirrelflight", b: "alderpaw", type: "family" },
      { a: "bramblestar", b: "squirrelflight", type: "mate" },
      { a: "sandstorm", b: "squirrelflight", type: "family" },
      { a: "sandstorm", b: "alderpaw", type: "ally" },
      { a: "alderpaw", b: "needlepaw", type: "ally" },
      { a: "twigkit", b: "violetkit", type: "family" },
      { a: "alderpaw", b: "twigkit", type: "ally" }
    ]
  },
  "avos-2-thunder-and-shadow": {
    nodes: [
      { id: "twigpaw", name: "Twigpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "violetpaw", name: "Violetpaw", clan: "ShadowClan", role: "Apprentice" },
      { id: "alderheart", name: "Alderpaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "needlepaw", name: "Needlepaw", clan: "ShadowClan", role: "Apprentice (joins the rogues)" },
      { id: "rowanstar", name: "Rowanstar", clan: "ShadowClan", role: "Leader (failing)" },
      { id: "darktail", name: "Darktail", clan: "Loner / Rogue", role: "Rogue leader" }
    ],
    links: [
      { a: "twigpaw", b: "violetpaw", type: "family" },
      { a: "alderheart", b: "twigpaw", type: "ally" },
      { a: "alderheart", b: "needlepaw", type: "ally" },
      { a: "violetpaw", b: "needlepaw", type: "ally" },
      { a: "needlepaw", b: "darktail", type: "ally" },
      { a: "darktail", b: "rowanstar", type: "rival" }
    ]
  },
  "avos-3-shattered-sky": {
    nodes: [
      { id: "alderheart", name: "Alderheart", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "twigpaw", name: "Twigpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "violetpaw", name: "Violetpaw", clan: "ShadowClan", role: "Apprentice (in the Kin, spy)" },
      { id: "needletail", name: "Needletail", clan: "ShadowClan", role: "Kin member (dies for Violetpaw)" },
      { id: "darktail", name: "Darktail", clan: "Loner / Rogue", role: "Leader of the Kin" },
      { id: "onestar", name: "Onestar", clan: "WindClan", role: "Leader (Darktail's father, dies)" },
      { id: "hawkwing", name: "Hawkwing", clan: "SkyClan", role: "Deputy (father)" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" }
    ],
    links: [
      { a: "twigpaw", b: "violetpaw", type: "family" },
      { a: "hawkwing", b: "twigpaw", type: "family" },
      { a: "hawkwing", b: "violetpaw", type: "family" },
      { a: "violetpaw", b: "needletail", type: "ally" },
      { a: "darktail", b: "needletail", type: "rival" },
      { a: "onestar", b: "darktail", type: "family" },
      { a: "onestar", b: "darktail", type: "rival" },
      { a: "darktail", b: "leafstar", type: "rival" },
      { a: "leafstar", b: "hawkwing", type: "ally" },
      { a: "alderheart", b: "twigpaw", type: "ally" }
    ]
  },
  "avos-4-darkest-night": {
    nodes: [
      { id: "alderheart", name: "Alderheart", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "twigpaw", name: "Twigpaw", clan: "SkyClan", role: "Apprentice (returns to ThunderClan)" },
      { id: "violetpaw", name: "Violetpaw", clan: "SkyClan", role: "Apprentice" },
      { id: "hawkwing", name: "Hawkwing", clan: "SkyClan", role: "Deputy (father)" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" },
      { id: "tree", name: "Tree", clan: "Loner / Rogue", role: "Loner (sees the dead)" },
      { id: "rowanstar", name: "Rowanstar", clan: "ShadowClan", role: "Leader (gives up his Clan)" }
    ],
    links: [
      { a: "twigpaw", b: "violetpaw", type: "family" },
      { a: "hawkwing", b: "twigpaw", type: "family" },
      { a: "hawkwing", b: "violetpaw", type: "family" },
      { a: "leafstar", b: "hawkwing", type: "ally" },
      { a: "alderheart", b: "twigpaw", type: "ally" },
      { a: "violetpaw", b: "tree", type: "ally" },
      { a: "rowanstar", b: "leafstar", type: "ally" }
    ]
  },
  "avos-5-river-of-fire": {
    nodes: [
      { id: "rowanclaw", name: "Rowanclaw", clan: "ShadowClan", role: "Former leader (dies)" },
      { id: "tawnypelt", name: "Tawnypelt", clan: "ShadowClan", role: "Warrior (mate)" },
      { id: "tigerheart", name: "Tigerheart", clan: "ShadowClan", role: "Son (returns as Tigerstar)" },
      { id: "sleekwhisker", name: "Sleekwhisker", clan: "Loner / Rogue", role: "Former Kin rogue" },
      { id: "alderheart", name: "Alderheart", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "twigpaw", name: "Twigpaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "violetshine", name: "Violetshine", clan: "SkyClan", role: "Warrior" },
      { id: "tree", name: "Tree", clan: "SkyClan", role: "Mediator" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" }
    ],
    links: [
      { a: "rowanclaw", b: "tawnypelt", type: "mate" },
      { a: "rowanclaw", b: "tigerheart", type: "family" },
      { a: "tawnypelt", b: "tigerheart", type: "family" },
      { a: "sleekwhisker", b: "rowanclaw", type: "rival" },
      { a: "sleekwhisker", b: "tawnypelt", type: "rival" },
      { a: "twigpaw", b: "violetshine", type: "family" },
      { a: "alderheart", b: "twigpaw", type: "ally" },
      { a: "violetshine", b: "tree", type: "ally" },
      { a: "leafstar", b: "tree", type: "ally" }
    ]
  },
  "avos-6-the-raging-storm": {
    nodes: [
      { id: "twigbranch", name: "Twigbranch", clan: "ThunderClan", role: "Warrior" },
      { id: "violetshine", name: "Violetshine", clan: "SkyClan", role: "Warrior" },
      { id: "alderheart", name: "Alderheart", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "tigerstar2", name: "Tigerstar", clan: "ShadowClan", role: "Leader" },
      { id: "juniperclaw", name: "Juniperclaw", clan: "ShadowClan", role: "Deputy (poisoner, dies)" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" },
      { id: "tree", name: "Tree", clan: "SkyClan", role: "Mediator (sees the dead)" }
    ],
    links: [
      { a: "twigbranch", b: "violetshine", type: "family" },
      { a: "violetshine", b: "tree", type: "mate" },
      { a: "alderheart", b: "twigbranch", type: "ally" },
      { a: "leafstar", b: "violetshine", type: "ally" },
      { a: "tigerstar2", b: "leafstar", type: "rival" },
      { a: "tigerstar2", b: "juniperclaw", type: "ally" },
      { a: "juniperclaw", b: "leafstar", type: "rival" }
    ]
  },

  // ===================== THE BROKEN CODE =====================
  "tbc-1-lost-stars": {
    nodes: [
      { id: "bristlepaw", name: "Bristlepaw", clan: "ThunderClan", role: "Apprentice" },
      { id: "rootpaw", name: "Rootpaw", clan: "SkyClan", role: "Apprentice (sees ghosts)" },
      { id: "tree", name: "Tree", clan: "SkyClan", role: "Mediator (father)" },
      { id: "shadowpaw", name: "Shadowpaw", clan: "ShadowClan", role: "Medicine apprentice" },
      { id: "tigerstar2", name: "Tigerstar", clan: "ShadowClan", role: "Leader (father)" },
      { id: "bramblestar_ghost", name: "Bramblestar", clan: "ThunderClan", role: "Leader (dies, becomes a ghost)" },
      { id: "impostor", name: "'Bramblestar'", clan: "ThunderClan", role: "Spirit in Bramblestar's body" }
    ],
    links: [
      { a: "bristlepaw", b: "rootpaw", type: "ally" },
      { a: "tree", b: "rootpaw", type: "family" },
      { a: "rootpaw", b: "bramblestar_ghost", type: "ally" },
      { a: "impostor", b: "bramblestar_ghost", type: "rival" },
      { a: "tigerstar2", b: "shadowpaw", type: "family" },
      { a: "impostor", b: "shadowpaw", type: "rival" },
      { a: "bristlepaw", b: "bramblestar_ghost", type: "ally" }
    ]
  },
  "tbc-2-the-silent-thaw": {
    nodes: [
      { id: "rootspring", name: "Rootpaw", clan: "SkyClan", role: "Apprentice (sees ghosts)" },
      { id: "bristlefrost", name: "Bristlefrost", clan: "ThunderClan", role: "Warrior (impostor's helper, then rebel)" },
      { id: "shadowsight", name: "Shadowsight", clan: "ShadowClan", role: "Medicine Cat" },
      { id: "impostor", name: "'Bramblestar'", clan: "ThunderClan", role: "Leader (impostor)" },
      { id: "bramblestar_ghost", name: "Bramblestar", clan: "ThunderClan", role: "True leader (ghost)" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Deputy (banished)" }
    ],
    links: [
      { a: "rootspring", b: "bramblestar_ghost", type: "ally" },
      { a: "squirrelflight", b: "bramblestar_ghost", type: "mate" },
      { a: "impostor", b: "squirrelflight", type: "rival" },
      { a: "impostor", b: "bramblestar_ghost", type: "rival" },
      { a: "bristlefrost", b: "rootspring", type: "ally" },
      { a: "impostor", b: "shadowsight", type: "rival" }
    ]
  },
  "tbc-3-veil-of-shadows": {
    nodes: [
      { id: "bristlefrost", name: "Bristlefrost", clan: "ThunderClan", role: "Warrior (double agent)" },
      { id: "rootspring", name: "Rootspring", clan: "SkyClan", role: "Warrior" },
      { id: "shadowsight", name: "Shadowsight", clan: "ShadowClan", role: "Medicine Cat" },
      { id: "impostor", name: "'Bramblestar'", clan: "ThunderClan", role: "Leader (impostor)" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Deputy, then acting leader" },
      { id: "tigerstar2", name: "Tigerstar", clan: "ShadowClan", role: "Leader" }
    ],
    links: [
      { a: "bristlefrost", b: "impostor", type: "rival" },
      { a: "bristlefrost", b: "rootspring", type: "mate" },
      { a: "shadowsight", b: "impostor", type: "rival" },
      { a: "tigerstar2", b: "impostor", type: "rival" },
      { a: "impostor", b: "squirrelflight", type: "rival" }
    ]
  },
  "tbc-4-darkness-within": {
    nodes: [
      { id: "ashfur", name: "Ashfur", clan: "Dark Forest", role: "Villain (in Bramblestar's body)" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Acting leader" },
      { id: "bristlefrost", name: "Bristlefrost", clan: "ThunderClan", role: "Warrior" },
      { id: "rootspring", name: "Rootspring", clan: "SkyClan", role: "Warrior" },
      { id: "shadowsight", name: "Shadowsight", clan: "ShadowClan", role: "Medicine Cat" },
      { id: "bramblestar_ghost", name: "Bramblestar", clan: "ThunderClan", role: "True leader (ghost)" }
    ],
    links: [
      { a: "ashfur", b: "squirrelflight", type: "rival" },
      { a: "ashfur", b: "bramblestar_ghost", type: "rival" },
      { a: "bristlefrost", b: "ashfur", type: "rival" },
      { a: "bristlefrost", b: "rootspring", type: "mate" },
      { a: "shadowsight", b: "ashfur", type: "rival" },
      { a: "squirrelflight", b: "bramblestar_ghost", type: "mate" }
    ]
  },
  "tbc-5-the-place-of-no-stars": {
    nodes: [
      { id: "bristlefrost", name: "Bristlefrost", clan: "ThunderClan", role: "Warrior" },
      { id: "rootspring", name: "Rootspring", clan: "SkyClan", role: "Warrior" },
      { id: "shadowsight", name: "Shadowsight", clan: "ShadowClan", role: "Medicine Cat" },
      { id: "ashfur", name: "Ashfur", clan: "Dark Forest", role: "Villain" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Acting leader (captive)" },
      { id: "bramblestar_ghost", name: "Bramblestar", clan: "ThunderClan", role: "Leader (spirit, regains his body)" }
    ],
    links: [
      { a: "bristlefrost", b: "rootspring", type: "mate" },
      { a: "bristlefrost", b: "ashfur", type: "rival" },
      { a: "rootspring", b: "bramblestar_ghost", type: "ally" },
      { a: "shadowsight", b: "ashfur", type: "rival" },
      { a: "bristlefrost", b: "shadowsight", type: "ally" },
      { a: "ashfur", b: "squirrelflight", type: "rival" },
      { a: "squirrelflight", b: "bramblestar_ghost", type: "mate" }
    ]
  },
  "tbc-6-a-light-in-the-mist": {
    nodes: [
      { id: "bristlefrost", name: "Bristlefrost", clan: "ThunderClan", role: "Warrior (dies utterly)" },
      { id: "rootspring", name: "Rootspring", clan: "SkyClan", role: "Warrior" },
      { id: "shadowsight", name: "Shadowsight", clan: "ShadowClan", role: "Medicine Cat" },
      { id: "ashfur", name: "Ashfur", clan: "Dark Forest", role: "Villain (defeated)" },
      { id: "bramblestar", name: "Bramblestar", clan: "ThunderClan", role: "Leader (restored)" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Deputy" }
    ],
    links: [
      { a: "bristlefrost", b: "ashfur", type: "rival" },
      { a: "bristlefrost", b: "rootspring", type: "mate" },
      { a: "bramblestar", b: "squirrelflight", type: "mate" },
      { a: "ashfur", b: "squirrelflight", type: "rival" },
      { a: "shadowsight", b: "bristlefrost", type: "ally" }
    ]
  },

  // ===================== A STARLESS CLAN =====================
  "asc-1-river": {
    nodes: [
      { id: "frostpaw", name: "Frostpaw", clan: "RiverClan", role: "Medicine apprentice" },
      { id: "mothwing", name: "Mothwing", clan: "RiverClan", role: "Medicine Cat (no StarClan)" },
      { id: "mistystar", name: "Mistystar", clan: "RiverClan", role: "Leader (dies)" },
      { id: "curlfeather", name: "Curlfeather", clan: "RiverClan", role: "Warrior (mother, dies)" },
      { id: "splashtail", name: "Splashtail", clan: "RiverClan", role: "Warrior" },
      { id: "flamepaw", name: "Flamepaw", clan: "ThunderClan", role: "Apprentice (becomes Nightheart)" },
      { id: "sparkpelt", name: "Sparkpelt", clan: "ThunderClan", role: "Warrior (mother)" },
      { id: "sunbeam", name: "Sunbeam", clan: "ShadowClan", role: "Warrior" },
      { id: "berryheart", name: "Berryheart", clan: "ShadowClan", role: "Warrior (mother)" }
    ],
    links: [
      { a: "mothwing", b: "frostpaw", type: "mentor" },
      { a: "curlfeather", b: "frostpaw", type: "family" },
      { a: "mistystar", b: "frostpaw", type: "ally" },
      { a: "frostpaw", b: "splashtail", type: "ally" },
      { a: "sparkpelt", b: "flamepaw", type: "family" },
      { a: "berryheart", b: "sunbeam", type: "family" }
    ]
  },
  "asc-2-sky": {
    nodes: [
      { id: "nightheart", name: "Nightheart", clan: "ThunderClan", role: "Warrior (leaves for ShadowClan)" },
      { id: "sparkpelt", name: "Sparkpelt", clan: "ThunderClan", role: "Warrior (mother)" },
      { id: "sunbeam", name: "Sunbeam", clan: "ShadowClan", role: "Warrior" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Leader (takes over RiverClan)" },
      { id: "frostpaw", name: "Frostpaw", clan: "RiverClan", role: "Medicine apprentice" },
      { id: "owlnose", name: "Owlnose", clan: "RiverClan", role: "Chosen leader (steps down)" },
      { id: "splashtail", name: "Splashtail", clan: "RiverClan", role: "Warrior (named deputy)" }
    ],
    links: [
      { a: "sparkpelt", b: "nightheart", type: "family" },
      { a: "nightheart", b: "sunbeam", type: "ally" },
      { a: "tigerstar", b: "sunbeam", type: "ally" },
      { a: "frostpaw", b: "owlnose", type: "ally" },
      { a: "frostpaw", b: "splashtail", type: "ally" },
      { a: "owlnose", b: "splashtail", type: "ally" },
      { a: "tigerstar", b: "splashtail", type: "rival" }
    ]
  },
  "asc-3-shadow": {
    nodes: [
      { id: "sunbeam", name: "Sunbeam", clan: "ShadowClan", role: "Warrior" },
      { id: "berryheart", name: "Berryheart", clan: "ShadowClan", role: "Warrior (mother, plotter)" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Leader (holds RiverClan)" },
      { id: "nightheart", name: "Nightheart", clan: "ThunderClan", role: "Warrior (tries to join ShadowClan)" },
      { id: "frostpaw", name: "Frostpaw", clan: "RiverClan", role: "Medicine apprentice, then warrior apprentice" },
      { id: "harelight", name: "Harelight", clan: "RiverClan", role: "Warrior (mentor)" },
      { id: "splashtail", name: "Splashtail", clan: "RiverClan", role: "Warrior (secret killer)" }
    ],
    links: [
      { a: "nightheart", b: "sunbeam", type: "mate" },
      { a: "berryheart", b: "sunbeam", type: "family" },
      { a: "berryheart", b: "nightheart", type: "rival" },
      { a: "berryheart", b: "splashtail", type: "ally" },
      { a: "tigerstar", b: "sunbeam", type: "ally" },
      { a: "tigerstar", b: "splashtail", type: "rival" },
      { a: "harelight", b: "frostpaw", type: "mentor" },
      { a: "frostpaw", b: "splashtail", type: "mate" },
      { a: "splashtail", b: "frostpaw", type: "rival" }
    ]
  },
  "asc-4-thunder": {
    nodes: [
      { id: "frostpaw", name: "Frostpaw", clan: "RiverClan", role: "Medicine apprentice (in hiding)" },
      { id: "splashtail", name: "Splashtail", clan: "RiverClan", role: "Warrior (killer, claimed as leader)" },
      { id: "curlfeather", name: "Curlfeather", clan: "RiverClan", role: "Mother (dead, plotted with Splashtail)" },
      { id: "riverstar", name: "Riverstar", clan: "StarClan", role: "Founder (spirit guide)" },
      { id: "nightheart", name: "Nightheart", clan: "ThunderClan", role: "Warrior" },
      { id: "sunbeam", name: "Sunbeam", clan: "ThunderClan", role: "Warrior (joins from ShadowClan)" }
    ],
    links: [
      { a: "splashtail", b: "frostpaw", type: "rival" },
      { a: "curlfeather", b: "frostpaw", type: "family" },
      { a: "splashtail", b: "curlfeather", type: "rival" },
      { a: "riverstar", b: "frostpaw", type: "ally" },
      { a: "frostpaw", b: "nightheart", type: "ally" },
      { a: "nightheart", b: "sunbeam", type: "mate" }
    ]
  },
  "asc-5-wind": {
    nodes: [
      { id: "frostpaw", name: "Frostpaw", clan: "RiverClan", role: "Exiled medicine apprentice" },
      { id: "splashtail", name: "Splashtail", clan: "RiverClan", role: "False leader (Splashstar)" },
      { id: "harelight", name: "Harelight", clan: "RiverClan", role: "Deputy (slain)" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Leader (shelters Frostpaw)" },
      { id: "berryheart", name: "Berryheart", clan: "Loner / Rogue", role: "Exile (Sunbeam's mother)" },
      { id: "nightheart", name: "Nightheart", clan: "ThunderClan", role: "Warrior" },
      { id: "sunbeam", name: "Sunbeam", clan: "ThunderClan", role: "Warrior" }
    ],
    links: [
      { a: "splashtail", b: "frostpaw", type: "rival" },
      { a: "splashtail", b: "harelight", type: "rival" },
      { a: "tigerstar", b: "splashtail", type: "rival" },
      { a: "tigerstar", b: "frostpaw", type: "ally" },
      { a: "berryheart", b: "splashtail", type: "ally" },
      { a: "berryheart", b: "sunbeam", type: "family" },
      { a: "nightheart", b: "sunbeam", type: "mate" },
      { a: "frostpaw", b: "nightheart", type: "ally" }
    ]
  },
  "asc-6-star": {
    nodes: [
      { id: "frostpaw", name: "Frostpaw", clan: "RiverClan", role: "Medicine apprentice (becomes Frostdawn)" },
      { id: "splashtail", name: "Splashtail", clan: "RiverClan", role: "False leader (killed)" },
      { id: "icewing", name: "Icewing", clan: "RiverClan", role: "Warrior (becomes Icestar)" },
      { id: "berryheart", name: "Berryheart", clan: "RiverClan", role: "Splashtail's deputy (dies)" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Leader" },
      { id: "nightheart", name: "Nightheart", clan: "ThunderClan", role: "Warrior" },
      { id: "sunbeam", name: "Sunbeam", clan: "ThunderClan", role: "Warrior" }
    ],
    links: [
      { a: "frostpaw", b: "splashtail", type: "rival" },
      { a: "tigerstar", b: "splashtail", type: "rival" },
      { a: "splashtail", b: "berryheart", type: "rival" },
      { a: "berryheart", b: "sunbeam", type: "family" },
      { a: "nightheart", b: "sunbeam", type: "mate" },
      { a: "frostpaw", b: "icewing", type: "ally" },
      { a: "frostpaw", b: "tigerstar", type: "ally" },
      { a: "frostpaw", b: "nightheart", type: "ally" }
    ]
  },

  // ===================== SUPER EDITIONS =====================
  "se-firestars-quest": {
    nodes: [
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Leader" },
      { id: "sandstorm", name: "Sandstorm", clan: "ThunderClan", role: "Warrior (mate)" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "New leader" },
      { id: "skywatcher", name: "Skywatcher", clan: "SkyClan", role: "Elder (lore-keeper)" },
      { id: "echosong", name: "Echosong", clan: "SkyClan", role: "Medicine Cat" }
    ],
    links: [
      { a: "firestar", b: "sandstorm", type: "mate" },
      { a: "firestar", b: "leafstar", type: "mentor" },
      { a: "firestar", b: "skywatcher", type: "ally" },
      { a: "leafstar", b: "echosong", type: "ally" },
      { a: "leafstar", b: "skywatcher", type: "ally" }
    ]
  },
  "se-bluestars-prophecy": {
    nodes: [
      { id: "bluefur", name: "Bluefur", clan: "ThunderClan", role: "Warrior → Leader" },
      { id: "snowfur", name: "Snowfur", clan: "ThunderClan", role: "Sister (dies)" },
      { id: "thistleclaw", name: "Thistleclaw", clan: "ThunderClan", role: "Warrior (rival)" },
      { id: "oakheart", name: "Oakheart", clan: "RiverClan", role: "Warrior (mate)" },
      { id: "mistykit", name: "Mistykit", clan: "RiverClan", role: "Kit (given up)" },
      { id: "sunstar", name: "Sunstar", clan: "ThunderClan", role: "Leader" }
    ],
    links: [
      { a: "bluefur", b: "snowfur", type: "family" },
      { a: "bluefur", b: "oakheart", type: "mate" },
      { a: "bluefur", b: "mistykit", type: "family" },
      { a: "oakheart", b: "mistykit", type: "family" },
      { a: "thistleclaw", b: "bluefur", type: "rival" },
      { a: "sunstar", b: "bluefur", type: "mentor" }
    ]
  },
  "se-skyclans-destiny": {
    nodes: [
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" },
      { id: "sharpclaw", name: "Sharpclaw", clan: "SkyClan", role: "Deputy" },
      { id: "echosong", name: "Echosong", clan: "SkyClan", role: "Medicine Cat" },
      { id: "billystorm", name: "Billystorm", clan: "SkyClan", role: "Daylight-warrior (love)" },
      { id: "stick", name: "Stick", clan: "Loner / Rogue", role: "Rogue leader (seeks help)" },
      { id: "dodge", name: "Dodge", clan: "Loner / Rogue", role: "Stick's rival" }
    ],
    links: [
      { a: "leafstar", b: "sharpclaw", type: "ally" },
      { a: "leafstar", b: "echosong", type: "ally" },
      { a: "leafstar", b: "billystorm", type: "mate" },
      { a: "stick", b: "sharpclaw", type: "ally" },
      { a: "stick", b: "leafstar", type: "ally" },
      { a: "dodge", b: "stick", type: "rival" }
    ]
  },
  "se-crookedstars-promise": {
    nodes: [
      { id: "crookedstar", name: "Crookedstar", clan: "RiverClan", role: "Kit → Leader" },
      { id: "mapleshade", name: "Mapleshade", clan: "Dark Forest", role: "Manipulating spirit" },
      { id: "oakheart", name: "Oakheart", clan: "RiverClan", role: "Brother" },
      { id: "rainflower", name: "Rainflower", clan: "RiverClan", role: "Mother (rejects him)" },
      { id: "willowbreeze", name: "Willowbreeze", clan: "RiverClan", role: "Mate" },
      { id: "silverstream", name: "Silverstream", clan: "RiverClan", role: "Daughter (dies)" }
    ],
    links: [
      { a: "mapleshade", b: "crookedstar", type: "rival" },
      { a: "crookedstar", b: "oakheart", type: "family" },
      { a: "rainflower", b: "crookedstar", type: "family" },
      { a: "rainflower", b: "crookedstar", type: "rival" },
      { a: "crookedstar", b: "willowbreeze", type: "mate" },
      { a: "crookedstar", b: "silverstream", type: "family" }
    ]
  },
  "se-yellowfangs-secret": {
    nodes: [
      { id: "yellowfang", name: "Yellowfang", clan: "ShadowClan", role: "Warrior → Medicine Cat" },
      { id: "sagewhisker", name: "Sagewhisker", clan: "ShadowClan", role: "Medicine Cat (mentor)" },
      { id: "raggedstar", name: "Raggedstar", clan: "ShadowClan", role: "Leader (mate)" },
      { id: "brokenstar", name: "Brokenstar", clan: "ShadowClan", role: "Son (tyrant)" },
      { id: "brightflower", name: "Brightflower", clan: "ShadowClan", role: "Mother" },
      { id: "brackenfoot", name: "Brackenfoot", clan: "ShadowClan", role: "Father" }
    ],
    links: [
      { a: "sagewhisker", b: "yellowfang", type: "mentor" },
      { a: "yellowfang", b: "raggedstar", type: "mate" },
      { a: "yellowfang", b: "brokenstar", type: "family" },
      { a: "yellowfang", b: "brokenstar", type: "rival" },
      { a: "raggedstar", b: "brokenstar", type: "family" },
      { a: "brightflower", b: "yellowfang", type: "family" },
      { a: "brackenfoot", b: "yellowfang", type: "family" }
    ]
  },
  "se-moth-flights-vision": {
    nodes: [
      { id: "mothflight", name: "Moth Flight", clan: "WindClan", role: "First Medicine Cat" },
      { id: "windstar", name: "Wind Runner", clan: "WindClan", role: "Leader (mother, becomes Windstar)" },
      { id: "micah", name: "Micah", clan: "SkyClan", role: "Farm cat, SkyClan medicine cat (mate, dies)" },
      { id: "dappledpelt", name: "Dappled Pelt", clan: "RiverClan", role: "First medicine cat" },
      { id: "cloudspots", name: "Cloud Spots", clan: "ThunderClan", role: "First medicine cat" },
      { id: "pebbleheart", name: "Pebble Heart", clan: "ShadowClan", role: "First medicine cat" }
    ],
    links: [
      { a: "windstar", b: "mothflight", type: "family" },
      { a: "mothflight", b: "micah", type: "mate" },
      { a: "mothflight", b: "dappledpelt", type: "ally" },
      { a: "mothflight", b: "cloudspots", type: "ally" },
      { a: "mothflight", b: "pebbleheart", type: "ally" }
    ]
  },
  "se-tallstars-revenge": {
    nodes: [
      { id: "talltail", name: "Talltail", clan: "WindClan", role: "Apprentice → Leader" },
      { id: "sandgorse", name: "Sandgorse", clan: "WindClan", role: "Father (dies)" },
      { id: "jake", name: "Jake", clan: "Kittypet", role: "Friend (Firestar's father)" },
      { id: "sparrow", name: "Sparrow", clan: "Loner / Rogue", role: "Blamed rogue" },
      { id: "shrewclaw", name: "Shrewclaw", clan: "WindClan", role: "Rival Clanmate" }
    ],
    links: [
      { a: "sandgorse", b: "talltail", type: "family" },
      { a: "talltail", b: "jake", type: "ally" },
      { a: "talltail", b: "sparrow", type: "rival" },
      { a: "talltail", b: "shrewclaw", type: "rival" }
    ]
  },
  "se-bramblestars-storm": {
    nodes: [
      { id: "bramblestar", name: "Bramblestar", clan: "ThunderClan", role: "Leader" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Deputy" },
      { id: "jayfeather", name: "Jayfeather", clan: "ThunderClan", role: "Medicine Cat" },
      { id: "jessy", name: "Jessy", clan: "Kittypet", role: "Rescued kittypet" },
      { id: "tawnypelt", name: "Tawnypelt", clan: "ShadowClan", role: "Warrior (sister)" },
      { id: "rowanstar", name: "Rowanstar", clan: "ShadowClan", role: "Leader" },
      { id: "firestar_mem", name: "Firestar", clan: "StarClan", role: "Predecessor (memory)" }
    ],
    links: [
      { a: "bramblestar", b: "squirrelflight", type: "mate" },
      { a: "bramblestar", b: "jayfeather", type: "ally" },
      { a: "bramblestar", b: "jessy", type: "ally" },
      { a: "bramblestar", b: "tawnypelt", type: "family" },
      { a: "tawnypelt", b: "rowanstar", type: "mate" },
      { a: "rowanstar", b: "bramblestar", type: "rival" },
      { a: "firestar_mem", b: "bramblestar", type: "ally" }
    ]
  },
  "se-hawkwings-journey": {
    nodes: [
      { id: "hawkwing", name: "Hawkwing", clan: "SkyClan", role: "Warrior, later deputy" },
      { id: "sharpclaw", name: "Sharpclaw", clan: "SkyClan", role: "Deputy (father, slain)" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" },
      { id: "darktail", name: "Darktail", clan: "Loner / Rogue", role: "Conqueror of the gorge" },
      { id: "pebbleshine", name: "Pebbleshine", clan: "SkyClan", role: "Mate (lost)" },
      { id: "twigkit", name: "Twigkit", clan: "SkyClan", role: "Daughter (unknown to him)" },
      { id: "violetkit", name: "Violetkit", clan: "SkyClan", role: "Daughter (unknown to him)" }
    ],
    links: [
      { a: "hawkwing", b: "pebbleshine", type: "mate" },
      { a: "sharpclaw", b: "hawkwing", type: "family" },
      { a: "hawkwing", b: "twigkit", type: "family" },
      { a: "hawkwing", b: "violetkit", type: "family" },
      { a: "leafstar", b: "hawkwing", type: "ally" },
      { a: "darktail", b: "hawkwing", type: "rival" },
      { a: "darktail", b: "sharpclaw", type: "rival" },
      { a: "darktail", b: "leafstar", type: "rival" }
    ]
  },
  "se-tigerhearts-shadow": {
    nodes: [
      { id: "tigerheart", name: "Tigerheart", clan: "ShadowClan", role: "Warrior → Tigerstar" },
      { id: "dovewing", name: "Dovewing", clan: "ThunderClan", role: "Mate (forbidden)" },
      { id: "shadowkit", name: "Shadowkit", clan: "ShadowClan", role: "Son (born in the city)" },
      { id: "rowanstar", name: "Rowanstar", clan: "ShadowClan", role: "Father / failing leader" },
      { id: "spire", name: "Spire", clan: "Loner / Rogue", role: "Guardian cats' healer (dies)" }
    ],
    links: [
      { a: "tigerheart", b: "dovewing", type: "mate" },
      { a: "tigerheart", b: "shadowkit", type: "family" },
      { a: "dovewing", b: "shadowkit", type: "family" },
      { a: "rowanstar", b: "tigerheart", type: "family" },
      { a: "tigerheart", b: "spire", type: "ally" }
    ]
  },
  "se-riverstars-home": {
    nodes: [
      { id: "riverstar", name: "River Ripple", clan: "RiverClan", role: "Founder and first leader" },
      { id: "night", name: "Night", clan: "RiverClan", role: "River cat (teaches him to fish)" },
      { id: "finch", name: "Finch", clan: "RiverClan", role: "Mate (park cat)" },
      { id: "arc", name: "Arc", clan: "Loner / Rogue", role: "Park mentor" },
      { id: "flutter", name: "Flutter", clan: "Loner / Rogue", role: "Lost love (park cat)" },
      { id: "slash", name: "Slash", clan: "Loner / Rogue", role: "Rogue (takes the park cats' home)" },
      { id: "graywing", name: "Gray Wing", clan: "Moor Group", role: "Fellow founder (names RiverClan)" },
      { id: "clearsky", name: "Clear Sky", clan: "SkyClan", role: "Rival leader (Skystar)" }
    ],
    links: [
      { a: "arc", b: "riverstar", type: "mentor" },
      { a: "night", b: "riverstar", type: "ally" },
      { a: "riverstar", b: "flutter", type: "mate" },
      { a: "riverstar", b: "finch", type: "mate" },
      { a: "slash", b: "riverstar", type: "rival" },
      { a: "graywing", b: "riverstar", type: "ally" },
      { a: "clearsky", b: "riverstar", type: "rival" }
    ]
  },
  "se-leopardstars-honor": {
    nodes: [
      { id: "leopardstar", name: "Leopardfur", clan: "RiverClan", role: "Warrior → Leader" },
      { id: "crookedstar", name: "Crookedstar", clan: "RiverClan", role: "Leader" },
      { id: "mudfur", name: "Mudfur", clan: "RiverClan", role: "Father (medicine cat)" },
      { id: "frogleap", name: "Frogleap", clan: "RiverClan", role: "Love (parted)" },
      { id: "whiteclaw", name: "Whiteclaw", clan: "RiverClan", role: "Apprentice (dies in the gorge)" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Ally (disastrous)" },
      { id: "graystripe", name: "Graystripe", clan: "ThunderClan", role: "Blamed rival" }
    ],
    links: [
      { a: "crookedstar", b: "leopardstar", type: "ally" },
      { a: "mudfur", b: "leopardstar", type: "family" },
      { a: "leopardstar", b: "frogleap", type: "mate" },
      { a: "leopardstar", b: "whiteclaw", type: "mentor" },
      { a: "leopardstar", b: "tigerstar", type: "ally" },
      { a: "leopardstar", b: "tigerstar", type: "rival" },
      { a: "leopardstar", b: "graystripe", type: "rival" }
    ]
  },
  "se-onestars-confession": {
    nodes: [
      { id: "onestar", name: "Onestar", clan: "WindClan", role: "Warrior → Leader" },
      { id: "smoke", name: "Smoke", clan: "Kittypet", role: "Secret love" },
      { id: "darktail", name: "Darktail", clan: "Loner / Rogue", role: "Abandoned son" },
      { id: "whitetail", name: "Whitetail", clan: "WindClan", role: "Mate" },
      { id: "firestar", name: "Firestar", clan: "ThunderClan", role: "Old friend" }
    ],
    links: [
      { a: "onestar", b: "smoke", type: "mate" },
      { a: "onestar", b: "darktail", type: "family" },
      { a: "onestar", b: "darktail", type: "rival" },
      { a: "onestar", b: "whitetail", type: "mate" },
      { a: "onestar", b: "firestar", type: "ally" }
    ]
  },
  "se-crowfeathers-trial": {
    nodes: [
      { id: "crowfeather", name: "Crowfeather", clan: "WindClan", role: "Warrior" },
      { id: "breezepelt", name: "Breezepelt", clan: "WindClan", role: "Son (ex-Dark Forest)" },
      { id: "nightcloud", name: "Nightcloud", clan: "WindClan", role: "Former mate (mother)" },
      { id: "leafpool_mem", name: "Leafpool", clan: "ThunderClan", role: "Lost love" },
      { id: "feathertail_mem", name: "Feathertail", clan: "StarClan", role: "Lost love" },
      { id: "ashfoot", name: "Ashfoot", clan: "StarClan", role: "Mother (spirit)" }
    ],
    links: [
      { a: "crowfeather", b: "breezepelt", type: "family" },
      { a: "crowfeather", b: "nightcloud", type: "mate" },
      { a: "nightcloud", b: "breezepelt", type: "family" },
      { a: "crowfeather", b: "breezepelt", type: "rival" },
      { a: "crowfeather", b: "leafpool_mem", type: "mate" },
      { a: "crowfeather", b: "feathertail_mem", type: "mate" },
      { a: "ashfoot", b: "crowfeather", type: "family" }
    ]
  },
  "se-squirrelflights-hope": {
    nodes: [
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Deputy" },
      { id: "bramblestar", name: "Bramblestar", clan: "ThunderClan", role: "Leader (mate)" },
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Sister (dies)" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" },
      { id: "moonlight", name: "Moonlight", clan: "Loner / Rogue", role: "Leader of the Sisters (dies)" },
      { id: "firestar_mem", name: "Firestar", clan: "StarClan", role: "Father (memory)" }
    ],
    links: [
      { a: "squirrelflight", b: "bramblestar", type: "mate" },
      { a: "squirrelflight", b: "bramblestar", type: "rival" },
      { a: "squirrelflight", b: "leafpool", type: "family" },
      { a: "firestar_mem", b: "squirrelflight", type: "family" },
      { a: "squirrelflight", b: "leafstar", type: "ally" },
      { a: "squirrelflight", b: "moonlight", type: "ally" },
      { a: "bramblestar", b: "moonlight", type: "rival" }
    ]
  },
  "se-graystripes-vow": {
    nodes: [
      { id: "graystripe", name: "Graystripe", clan: "ThunderClan", role: "Elder (deputy in the past)" },
      { id: "stormfur", name: "Stormfur", clan: "Tribe", role: "Son" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Acting leader" },
      { id: "firestar_mem", name: "Firestar", clan: "StarClan", role: "Oldest friend (memory)" },
      { id: "gremlin", name: "Gremlin", clan: "BloodClan", role: "Queen (warns ThunderClan)" },
      { id: "fang", name: "Fang", clan: "Loner / Rogue", role: "Gremlin's son" },
      { id: "fury", name: "Fury", clan: "BloodClan", role: "Leader" }
    ],
    links: [
      { a: "graystripe", b: "stormfur", type: "family" },
      { a: "graystripe", b: "squirrelflight", type: "ally" },
      { a: "graystripe", b: "firestar_mem", type: "ally" },
      { a: "graystripe", b: "gremlin", type: "ally" },
      { a: "gremlin", b: "fang", type: "family" },
      { a: "graystripe", b: "fang", type: "ally" },
      { a: "fury", b: "graystripe", type: "rival" }
    ]
  },
  "se-ivypools-heart": {
    nodes: [
      { id: "ivypool", name: "Ivypool", clan: "ThunderClan", role: "Deputy" },
      { id: "bristlefrost", name: "Bristlefrost", clan: "ThunderClan", role: "Daughter (lost)" },
      { id: "fernsong", name: "Fernsong", clan: "ThunderClan", role: "Mate" },
      { id: "dovewing", name: "Dovewing", clan: "ShadowClan", role: "Sister" },
      { id: "whistlepaw", name: "Whistlepaw", clan: "WindClan", role: "Vision-bearer" },
      { id: "rootspring", name: "Rootspring", clan: "SkyClan", role: "Warrior (loved Bristlefrost)" },
      { id: "icewing", name: "Icewing", clan: "RiverClan", role: "Exiled warrior" }
    ],
    links: [
      { a: "ivypool", b: "bristlefrost", type: "family" },
      { a: "ivypool", b: "fernsong", type: "mate" },
      { a: "ivypool", b: "dovewing", type: "family" },
      { a: "ivypool", b: "whistlepaw", type: "ally" },
      { a: "ivypool", b: "rootspring", type: "ally" },
      { a: "rootspring", b: "bristlefrost", type: "mate" },
      { a: "ivypool", b: "icewing", type: "ally" }
    ]
  },

  // ===================== NOVELLAS =====================
  "nov-mapleshades-vengeance": {
    nodes: [
      { id: "mapleshade", name: "Mapleshade", clan: "ThunderClan", role: "Warrior, then exile" },
      { id: "appledusk", name: "Appledusk", clan: "RiverClan", role: "Love (betrays her)" },
      { id: "kits", name: "Her kits", clan: "ThunderClan", role: "Kits (drown)" },
      { id: "ravenwing", name: "Ravenwing", clan: "ThunderClan", role: "Medicine cat (exposes her)" },
      { id: "frecklewish", name: "Frecklewish", clan: "ThunderClan", role: "Warrior (blinded)" },
      { id: "perchpaw", name: "Perchpaw", clan: "RiverClan", role: "Apprentice (kills her)" }
    ],
    links: [
      { a: "mapleshade", b: "appledusk", type: "mate" },
      { a: "mapleshade", b: "appledusk", type: "rival" },
      { a: "mapleshade", b: "kits", type: "family" },
      { a: "ravenwing", b: "mapleshade", type: "rival" },
      { a: "mapleshade", b: "perchpaw", type: "rival" },
      { a: "mapleshade", b: "frecklewish", type: "rival" }
    ]
  },
  "nov-cloudstars-journey": {
    nodes: [
      { id: "cloudstar", name: "Cloudstar", clan: "SkyClan", role: "Leader" },
      { id: "birdflight", name: "Birdflight", clan: "SkyClan", role: "Mate" },
      { id: "buzzardtail", name: "Buzzardtail", clan: "SkyClan", role: "Deputy" },
      { id: "fourclans", name: "The four Clans", clan: "Other", role: "Refuse to help" }
    ],
    links: [
      { a: "cloudstar", b: "birdflight", type: "mate" },
      { a: "cloudstar", b: "buzzardtail", type: "ally" },
      { a: "fourclans", b: "cloudstar", type: "rival" }
    ]
  },
  "nov-goosefeathers-curse": {
    nodes: [
      { id: "goosefeather", name: "Goosefeather", clan: "ThunderClan", role: "Medicine Cat (seer)" },
      { id: "cloudberry", name: "Cloudberry", clan: "ThunderClan", role: "Medicine Cat (mentor)" },
      { id: "daisytoe", name: "Daisytoe", clan: "ThunderClan", role: "Mother" },
      { id: "moonflower", name: "Moonflower", clan: "ThunderClan", role: "Sister (Bluestar's mother)" },
      { id: "doestar", name: "Doestar", clan: "ThunderClan", role: "Leader" }
    ],
    links: [
      { a: "cloudberry", b: "goosefeather", type: "mentor" },
      { a: "daisytoe", b: "goosefeather", type: "family" },
      { a: "goosefeather", b: "moonflower", type: "family" },
      { a: "goosefeather", b: "doestar", type: "ally" }
    ]
  },
  "nov-hollyleafs-story": {
    nodes: [
      { id: "hollyleaf", name: "Hollyleaf", clan: "ThunderClan", role: "Warrior (in hiding)" },
      { id: "fallenleaves", name: "Fallen Leaves", clan: "Other", role: "Ancient tunnel spirit (companion)" },
      { id: "dovewing", name: "Dovewing", clan: "ThunderClan", role: "Warrior" },
      { id: "ivypool", name: "Ivypool", clan: "ThunderClan", role: "Warrior (spy)" },
      { id: "cherrypaw", name: "Cherrypaw", clan: "ThunderClan", role: "Apprentice (saved)" },
      { id: "molepaw", name: "Molepaw", clan: "ThunderClan", role: "Apprentice (saved)" }
    ],
    links: [
      { a: "hollyleaf", b: "fallenleaves", type: "ally" },
      { a: "hollyleaf", b: "dovewing", type: "ally" },
      { a: "hollyleaf", b: "ivypool", type: "ally" },
      { a: "hollyleaf", b: "cherrypaw", type: "ally" },
      { a: "hollyleaf", b: "molepaw", type: "ally" }
    ]
  },
  "nov-mistystars-omen": {
    nodes: [
      { id: "mistystar", name: "Mistystar", clan: "RiverClan", role: "New Leader" },
      { id: "mothwing", name: "Mothwing", clan: "RiverClan", role: "Medicine Cat (faithless)" },
      { id: "willowshine", name: "Willowshine", clan: "RiverClan", role: "Medicine Cat" },
      { id: "reedwhisker", name: "Reedwhisker", clan: "RiverClan", role: "Deputy (son)" },
      { id: "leopardstar", name: "Leopardstar", clan: "RiverClan", role: "Former leader (dies)" }
    ],
    links: [
      { a: "mistystar", b: "reedwhisker", type: "family" },
      { a: "mistystar", b: "mothwing", type: "rival" },
      { a: "mistystar", b: "mothwing", type: "ally" },
      { a: "mothwing", b: "willowshine", type: "mentor" },
      { a: "leopardstar", b: "mistystar", type: "ally" }
    ]
  },
  "nov-ravenpaws-farewell": {
    nodes: [
      { id: "ravenpaw", name: "Ravenpaw", clan: "Loner / Rogue", role: "Former ThunderClan (elder)" },
      { id: "barley", name: "Barley", clan: "Loner / Rogue", role: "Companion" },
      { id: "riley", name: "Riley", clan: "Kittypet", role: "Hopeful kit → SkyClan" },
      { id: "bella", name: "Bella", clan: "Kittypet", role: "Hopeful kit → SkyClan" },
      { id: "leafstar", name: "Leafstar", clan: "SkyClan", role: "Leader" }
    ],
    links: [
      { a: "ravenpaw", b: "barley", type: "mate" },
      { a: "ravenpaw", b: "riley", type: "mentor" },
      { a: "ravenpaw", b: "bella", type: "mentor" },
      { a: "leafstar", b: "riley", type: "ally" }
    ]
  },
  "nov-thunderstars-echo": {
    nodes: [
      { id: "thunderstar", name: "Thunderstar", clan: "ThunderClan", role: "First leader" },
      { id: "violetdawn", name: "Violet Dawn", clan: "ThunderClan", role: "Mate" },
      { id: "lightningtail", name: "Lightning Tail", clan: "ThunderClan", role: "Deputy and friend (dies)" },
      { id: "owleyes", name: "Owl Eyes", clan: "ThunderClan", role: "Warrior (new deputy)" },
      { id: "clearsky", name: "Skystar", clan: "SkyClan", role: "Father" },
      { id: "graywing", name: "Gray Wing", clan: "StarClan", role: "Foster father (spirit)" }
    ],
    links: [
      { a: "thunderstar", b: "violetdawn", type: "mate" },
      { a: "thunderstar", b: "lightningtail", type: "ally" },
      { a: "thunderstar", b: "owleyes", type: "ally" },
      { a: "clearsky", b: "thunderstar", type: "family" },
      { a: "graywing", b: "thunderstar", type: "family" }
    ]
  },
  "nov-pinestars-choice": {
    nodes: [
      { id: "pinestar", name: "Pinestar", clan: "ThunderClan", role: "Leader (leaves)" },
      { id: "leopardfoot", name: "Leopardfoot", clan: "ThunderClan", role: "Mate" },
      { id: "tigerkit", name: "Tigerkit", clan: "ThunderClan", role: "Son (→ Tigerstar)" },
      { id: "sunfall", name: "Sunfall", clan: "ThunderClan", role: "Deputy (→ Sunstar)" },
      { id: "jake", name: "Jake", clan: "Kittypet", role: "Friend" },
      { id: "shanty", name: "Shanty", clan: "Kittypet", role: "Friend (dies)" }
    ],
    links: [
      { a: "pinestar", b: "leopardfoot", type: "mate" },
      { a: "pinestar", b: "tigerkit", type: "family" },
      { a: "pinestar", b: "sunfall", type: "ally" },
      { a: "pinestar", b: "jake", type: "ally" },
      { a: "pinestar", b: "shanty", type: "ally" }
    ]
  },
  "nov-spottedleafs-heart": {
    nodes: [
      { id: "spottedleaf", name: "Spottedpaw", clan: "ThunderClan", role: "Medicine apprentice" },
      { id: "thistleclaw", name: "Thistleclaw", clan: "ThunderClan", role: "Infatuation (cruel)" },
      { id: "redtail", name: "Redtail", clan: "ThunderClan", role: "Brother" },
      { id: "bluefur", name: "Bluefur", clan: "ThunderClan", role: "Friend (→ Bluestar)" },
      { id: "tigerpaw", name: "Tigerpaw", clan: "ThunderClan", role: "Thistleclaw's apprentice" },
      { id: "featherwhisker", name: "Featherwhisker", clan: "ThunderClan", role: "Medicine Cat (mentor)" }
    ],
    links: [
      { a: "spottedleaf", b: "thistleclaw", type: "mate" },
      { a: "spottedleaf", b: "thistleclaw", type: "rival" },
      { a: "spottedleaf", b: "redtail", type: "family" },
      { a: "spottedleaf", b: "bluefur", type: "ally" },
      { a: "thistleclaw", b: "tigerpaw", type: "mentor" },
      { a: "featherwhisker", b: "spottedleaf", type: "mentor" }
    ]
  },
  "nov-tigerclaws-fury": {
    nodes: [
      { id: "tigerclaw", name: "Tigerclaw", clan: "Loner / Rogue", role: "Exile, later ShadowClan leader" },
      { id: "fireheart", name: "Fireheart", clan: "ThunderClan", role: "Rival (exposed him)" },
      { id: "blackfoot", name: "Blackfoot", clan: "ShadowClan", role: "Exiled ShadowClan ally" },
      { id: "runningnose", name: "Runningnose", clan: "ShadowClan", role: "Medicine Cat (names him leader)" },
      { id: "rogues", name: "The rogues", clan: "Loner / Rogue", role: "His followers" }
    ],
    links: [
      { a: "tigerclaw", b: "fireheart", type: "rival" },
      { a: "tigerclaw", b: "blackfoot", type: "ally" },
      { a: "tigerclaw", b: "rogues", type: "ally" },
      { a: "runningnose", b: "tigerclaw", type: "ally" }
    ]
  },
  "nov-leafpools-wish": {
    nodes: [
      { id: "leafpool", name: "Leafpool", clan: "ThunderClan", role: "Medicine Cat (secret mother)" },
      { id: "squirrelflight", name: "Squirrelflight", clan: "ThunderClan", role: "Sister (claims kits)" },
      { id: "crowfeather", name: "Crowfeather", clan: "WindClan", role: "Father" },
      { id: "thethree", name: "Jay, Lion & Holly", clan: "ThunderClan", role: "The kits" },
      { id: "yellowfang", name: "Yellowfang", clan: "StarClan", role: "Spirit guide" }
    ],
    links: [
      { a: "leafpool", b: "crowfeather", type: "mate" },
      { a: "leafpool", b: "thethree", type: "family" },
      { a: "crowfeather", b: "thethree", type: "family" },
      { a: "squirrelflight", b: "thethree", type: "family" },
      { a: "leafpool", b: "squirrelflight", type: "family" },
      { a: "yellowfang", b: "leafpool", type: "ally" }
    ]
  },
  "nov-dovewings-silence": {
    nodes: [
      { id: "dovewing", name: "Dovewing", clan: "ThunderClan", role: "Warrior (fading power)" },
      { id: "ivypool", name: "Ivypool", clan: "ThunderClan", role: "Sister (former Dark Forest trainee)" },
      { id: "bumblestripe", name: "Bumblestripe", clan: "ThunderClan", role: "Suitor" },
      { id: "lionblaze", name: "Lionblaze", clan: "ThunderClan", role: "Fellow of the Three" },
      { id: "bramblestar", name: "Bramblestar", clan: "ThunderClan", role: "New leader" },
      { id: "tigerheart", name: "Tigerheart", clan: "ShadowClan", role: "Former love" }
    ],
    links: [
      { a: "dovewing", b: "ivypool", type: "family" },
      { a: "dovewing", b: "bumblestripe", type: "mate" },
      { a: "dovewing", b: "lionblaze", type: "ally" },
      { a: "bramblestar", b: "ivypool", type: "ally" },
      { a: "dovewing", b: "tigerheart", type: "mate" }
    ]
  },
  "nov-shadowstars-life": {
    nodes: [
      { id: "shadowstar", name: "Shadowstar", clan: "ShadowClan", role: "First leader" },
      { id: "sunshadow", name: "Sun Shadow", clan: "ShadowClan", role: "Deputy (dies)" },
      { id: "windstar", name: "Windstar", clan: "WindClan", role: "Leader (sides with her)" },
      { id: "quickwater", name: "Quick Water", clan: "SkyClan", role: "Secret killer" },
      { id: "skystar", name: "Skystar", clan: "SkyClan", role: "Leader" },
      { id: "thunderstar", name: "Thunderstar", clan: "ThunderClan", role: "Leader (shelters Quick Water)" }
    ],
    links: [
      { a: "shadowstar", b: "sunshadow", type: "ally" },
      { a: "shadowstar", b: "quickwater", type: "rival" },
      { a: "shadowstar", b: "windstar", type: "ally" },
      { a: "shadowstar", b: "thunderstar", type: "rival" },
      { a: "thunderstar", b: "quickwater", type: "ally" },
      { a: "skystar", b: "thunderstar", type: "ally" }
    ]
  },
  "nov-redtails-debt": {
    nodes: [
      { id: "redtail", name: "Redtail", clan: "ThunderClan", role: "Deputy (murdered)" },
      { id: "tigerclaw", name: "Tigerclaw", clan: "ThunderClan", role: "Warrior (kills him)" },
      { id: "oakheart", name: "Oakheart", clan: "RiverClan", role: "Deputy (killed by Redtail)" },
      { id: "ravenpaw", name: "Ravenpaw", clan: "ThunderClan", role: "Apprentice (witness)" },
      { id: "bluestar", name: "Bluestar", clan: "ThunderClan", role: "Leader" }
    ],
    links: [
      { a: "tigerclaw", b: "redtail", type: "rival" },
      { a: "redtail", b: "oakheart", type: "rival" },
      { a: "redtail", b: "ravenpaw", type: "ally" },
      { a: "bluestar", b: "redtail", type: "ally" },
      { a: "tigerclaw", b: "ravenpaw", type: "mentor" }
    ]
  },
  "nov-mothwings-secret": {
    nodes: [
      { id: "mothwing", name: "Mothwing", clan: "RiverClan", role: "Medicine Cat" },
      { id: "hawkfrost", name: "Hawkfrost", clan: "RiverClan", role: "Brother (forges omen)" },
      { id: "tadpole", name: "Tadpole", clan: "Loner / Rogue", role: "Brother (drowned)" },
      { id: "mudfur", name: "Mudfur", clan: "RiverClan", role: "Mentor" },
      { id: "willowshine", name: "Willowshine", clan: "RiverClan", role: "Apprentice" },
      { id: "sasha", name: "Sasha", clan: "Loner / Rogue", role: "Mother" }
    ],
    links: [
      { a: "mothwing", b: "hawkfrost", type: "family" },
      { a: "mothwing", b: "tadpole", type: "family" },
      { a: "sasha", b: "mothwing", type: "family" },
      { a: "sasha", b: "hawkfrost", type: "family" },
      { a: "mudfur", b: "mothwing", type: "mentor" },
      { a: "mothwing", b: "willowshine", type: "mentor" }
    ]
  },
  "nov-pebbleshines-kits": {
    nodes: [
      { id: "pebbleshine", name: "Pebbleshine", clan: "SkyClan", role: "Warrior (mother, dies)" },
      { id: "hawkwing", name: "Hawkwing", clan: "SkyClan", role: "Mate" },
      { id: "kits", name: "Her two kits", clan: "SkyClan", role: "Newborns (later Twigkit and Violetkit)" },
      { id: "micah", name: "Micah", clan: "StarClan", role: "Spirit guide" },
      { id: "milo", name: "Milo & Olive", clan: "Kittypet", role: "Helpers" },
      { id: "bug", name: "Bug", clan: "Loner / Rogue", role: "Farm cat" }
    ],
    links: [
      { a: "pebbleshine", b: "hawkwing", type: "mate" },
      { a: "pebbleshine", b: "kits", type: "family" },
      { a: "hawkwing", b: "kits", type: "family" },
      { a: "micah", b: "pebbleshine", type: "ally" },
      { a: "pebbleshine", b: "milo", type: "ally" },
      { a: "pebbleshine", b: "bug", type: "ally" }
    ]
  },
  "nov-trees-roots": {
    nodes: [
      { id: "tree", name: "Tree", clan: "Loner / Rogue", role: "Loner (born Earth)" },
      { id: "moonlight", name: "Moonlight", clan: "Loner / Rogue", role: "Mother (leader of the Sisters)" },
      { id: "root", name: "Root", clan: "Loner / Rogue", role: "Father (dies)" },
      { id: "pebbleshine", name: "Pebbleshine", clan: "SkyClan", role: "Cat he helps" }
    ],
    links: [
      { a: "moonlight", b: "tree", type: "family" },
      { a: "root", b: "tree", type: "family" },
      { a: "root", b: "tree", type: "mentor" },
      { a: "tree", b: "pebbleshine", type: "ally" }
    ]
  },
  "nov-tawnypelts-clan": {
    nodes: [
      { id: "tawnypelt", name: "Tawnypelt", clan: "ShadowClan", role: "Deputy (steps down)" },
      { id: "tigerstar", name: "Tigerstar", clan: "ShadowClan", role: "Leader (son)" },
      { id: "dovewing", name: "Dovewing", clan: "ShadowClan", role: "Son's mate (travels with her)" },
      { id: "shadowkit", name: "Shadowkit", clan: "ShadowClan", role: "Grandson (visions)" },
      { id: "stoneteller", name: "Stoneteller", clan: "Tribe", role: "Tribe leader" }
    ],
    links: [
      { a: "tawnypelt", b: "tigerstar", type: "family" },
      { a: "tigerstar", b: "dovewing", type: "mate" },
      { a: "tawnypelt", b: "shadowkit", type: "family" },
      { a: "dovewing", b: "shadowkit", type: "family" },
      { a: "tawnypelt", b: "dovewing", type: "ally" },
      { a: "stoneteller", b: "shadowkit", type: "ally" }
    ]
  }
};
