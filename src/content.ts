export type Scene = "living" | "cedar" | "shellfish" | "arrival";

export type Phase = {
  id: string;
  shortName: string;
  name: string;
  shortRange: string;
  dateRange: string;
  context: string;
  translation: string | null;
  originalPhrase: string | null;
  intro: string;
  landscape: string;
  lifeways: string;
  evidenceTitle: string;
  evidence: string;
  findings: string[];
  source: string;
  scene: Scene;
};

export const phases: Phase[] = [
  {
    id: "living-homeland",
    shortName: "Living present",
    name: "A living homeland",
    shortRange: "PRESENT",
    dateRange: "Today · the story continues",
    context: "Living Haíɫzaqv territory",
    translation: null,
    originalPhrase: null,
    intro:
      "Triquet Island is not only a place of archaeological interest. It remains part of Haíɫzaqv territory, within the N̓úláw̓itxˇv tribal area, with cultural connections that continue today.",
    landscape:
      "A small island of sheltered tidal bays, gently sloping beaches, coastal rainforest, and bog ecosystems at the entrance to Kildidt Sound.",
    lifeways:
      "Berry patches, trapping lines, and a trapper's cabin are among the island's more recent and continuing cultural sites. The present is part of this history.",
    evidenceTitle: "A continuous relationship",
    evidence:
      "Shell middens, tidal fish traps, surface lithic deposits, and a house platform sit alongside places used by Haíɫzaqv people today. Together, they speak to a homeland shaped and cared for across generations.",
    findings: [
      "Seven recorded archaeological sites, including EkTb-9",
      "Cultural places that remain in use today",
    ],
    source: "Gauvreau et al. 2023; Gauvreau 2025",
    scene: "living",
  },
  {
    id: "dnyas",
    shortName: "Dṇ́y̓ás",
    name: "The Dṇ́y̓ás Phase",
    shortRange: "5,500-450 BP",
    dateRange: "5,500-450 years before present",
    context: "When western redcedar started to grow",
    translation: "When the western redcedar started to grow",
    originalPhrase: "lay̓asi q̓váxˇʔit dṇ́y̓ásaxˇi",
    intro:
      "This phase takes its name from a transformative change in the island's forests: the arrival of western redcedar, a tree that would become central to life along the Northwest Coast.",
    landscape:
      "Western redcedar became established within an already forested island landscape. Marine foods and plant resources continued to sustain life here.",
    lifeways:
      "People continued to shape the land through shell midden deposits. Knowledge of fishing, shellfish harvesting, plants, and place was sustained across thousands of years.",
    evidenceTitle: "Investment in place",
    evidence:
      "The archaeological record shows continuing occupation and terraforming with shell middens. Similarities in diet with the preceding phase suggest enduring connections to marine and plant foods.",
    findings: [
      "Western redcedar becomes part of the island environment",
      "Shell midden construction and terraforming continue",
    ],
    source: "Gauvreau et al. 2023",
    scene: "cedar",
  },
  {
    id: "cicxvpat",
    shortName: "C̓íc̓xvp̓át",
    name: "The C̓íc̓xvp̓át Phase",
    shortRange: "8,000-5,500 BP",
    dateRange: "8,000-5,500 years before present",
    context: "Shells of shellfish",
    translation: "Shells of shellfish",
    originalPhrase: "C̓íc̓xvp̓át",
    intro:
      "Named for the abundance of shellfish remains in the archaeological record, this phase reveals sophisticated relationships with intertidal resources, plants, and the land itself.",
    landscape:
      "Conifer forests, berry bushes, and peat spread across the island. Peaty soils also preserved rare organic materials that would decay at many other sites.",
    lifeways:
      "Researchers believe people harvested and propagated shellfish, tended estuarine root gardens, gathered berries, and intentionally built up shell middens to create foundations for plank houses.",
    evidenceTitle: "Preserved knowledge and practice",
    evidence:
      "Organic artifacts, shellfish remains, hearths, worked bone, and stone tools illuminate everyday life. A rare wooden atlatl, part of a spear-throwing tool, survived in the wet peat deposits.",
    findings: [
      "Wooden atlatl dated to 7,264-7,165 BP",
      "Hearths and shell midden layers dated to about 5,650-5,400 BP",
    ],
    source: "Gauvreau et al. 2023; Gauvreau 2025",
    scene: "shellfish",
  },
  {
    id: "galgla",
    shortName: "Gálgḷ̓a",
    name: "The Gálgḷ̓a Phase",
    shortRange: "14,000-8,000 BP",
    dateRange: "14,000-8,000 years before present",
    context: "When we arrived on the beach",
    translation: "When we arrived on the beach",
    originalPhrase: "Lay̓ṇtxv gálgla",
    intro:
      "The earliest chapter reaches back to a time when ice still covered the marjority of the mainland. Haíɫzaqv oral histories and archaeological evidence together ground this deep history in place.",
    landscape:
      "The island was more open than today, with exposed bedrock, shrubs, ferns, and a few conifers. Its relative sea level remained unusually stable as surrounding coastlines changed.",
    lifeways:
      "People likely used temporary shelters and relied on marine animals, fish, and shellfish. Stone toolmaking and travel by water were part of life on this ice-edge coast.",
    evidenceTitle: "The oldest dated evidence",
    evidence:
      "One of the oldest excavated layers contained dense concentrations of stone flakes and cores associated with an anvil stone. Later layers preserved charcoal, stone fragments, wood chips, and seeds.",
    findings: [
      "Earliest dated layer: 14,802-13,478 BP",
      "Stone flakes, cores, microblades, and an anvil stone",
    ],
    source: "Gauvreau et al. 2023; Gauvreau and McLaren 2016",
    scene: "arrival",
  },
];

export type Discovery = {
  number: string;
  age: string;
  title: string;
  description: string;
  icon: "stone" | "atlatl" | "wave" | "hearth" | "obsidian";
};

export const discoveries: Discovery[] = [
  {
    number: "01",
    age: "14,802-13,478 BP",
    title: "A place to make tools",
    description:
      "Stone flakes and cores lay together above an anvil stone. Evidence of people making and working with tools at the island's oldest dated layers.",
    icon: "stone",
  },
  {
    number: "02",
    age: "7,264-7,165 BP",
    title: "A wooden atlatl",
    description:
      "Wet, peaty soils preserved a rare wooden part of a spear-throwing tool, offering a direct connection to knowledge usually lost to decay.",
    icon: "atlatl",
  },
  {
    number: "03",
    age: "6,900-6,300 BP",
    title: "A sudden deposit",
    description:
      "A distinctive sand layer and large log may record a tsunami or major storm. Researchers compare the sand with simlar deposits in Japan.",
    icon: "wave",
  },
  {
    number: "04",
    age: "5,800-5,400 BP",
    title: "Hearths and a Needle",
    description:
      "Intact hearths held charcoal, burnt plant and animal remains, and worked bone. Traces of meals, warmth, and daily activity. Nearby, layed a bone needle possibly used for sewing clothing or nets.",
    icon: "hearth",
  },
  {
    number: "05",
    age: "CONNECTIONS ACROSS DISTANCE",
    title: "Materials on the move",
    description:
      "Obsidian from the Anahim Peak area (pictured), about 200 km away, and graphite possibly from the Bella Coola area point to relationships and exchange beyond the island.",
    icon: "obsidian",
  },
];
