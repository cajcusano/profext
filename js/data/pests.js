// Knowledge Library content.
// Written in the voice of a 30-year exterminator: explain what to do AND why.
// Ported from the original Anything app; keep the structure identical for every pest
// so pages stay consistent (identify → habitat → behavior → droppings → treat → materials → safety).


export const categories = [
  {
    id: "rodents",
    name: "Rodents",
    tagline: "Small mammals that can cause big problems",
    description:
      "Rodents are incredibly adaptable creatures. Understanding their behavior patterns, nesting habits, and food preferences is your first step to getting them out and keeping them out.",
    insight:
      "Different rodent species require different approaches. Mice are bold and curious, while rats are cautious and smart. Getting the species right means getting the treatment right.",
  },
  {
    id: "insects",
    name: "Insects",
    tagline: "Six-legged invaders with complex behaviors",
    description:
      "Each insect species has evolved unique survival strategies. The secret to control is disrupting their specific life cycles and eliminating what attracts them to your home.",
    insight:
      "Insect behavior varies dramatically by species. What works for ants won't work for spiders. Take time to identify exactly what you're dealing with before choosing your strategy.",
  },
];

export const pests = [
  {
    slug: "mice",
    category: "rodents",
    name: "House Mice",
    scientific: "Mus musculus",
    tagline: "Small, curious, and prolific breeders",
    quickSigns: "Small dark droppings, gnaw marks, scratching sounds",
    identification: {
      size: "Small - 2.5 to 3.5 inches long (not including tail)",
      appearance: "Gray to brown fur, large ears relative to head size, pointed snout",
      distinguishing:
        "Curious nature - they will investigate new objects immediately, unlike rats who are cautious",
    },
    habitat: {
      preferred: "Warm, hidden spaces close to food sources",
      nesting: "Wall voids, behind appliances, in cabinets, basements, attics",
      materials: "Shredded paper, fabric, insulation, dried plant matter",
      signs: "Small entry holes (1/4 inch), gnaw marks on food packaging",
    },
    behavior: {
      activity: "Most active at dusk and dawn, but will forage during day if hungry",
      territory: "Small home range - usually within 10-30 feet of nest",
      social: "Live in family groups, very social with their colony",
      reproduction:
        "Can have 5-10 litters per year with 4-8 babies each - this is why speed matters!",
    },
    droppings: {
      appearance: "Small, dark, rod-shaped pellets about 1/8 to 1/4 inch long",
      quantity: "50-80 droppings per day per mouse",
      location: "Along walls, in cupboards, drawers, near food sources",
      freshness: "Fresh droppings are dark and soft, older ones are gray and crumbly",
    },
    treatment: {
      strategy:
        "Exclusion first, then elimination. Cut off food and entry points before trapping",
      steps: [
        "Seal all entry points smaller than 1/4 inch with steel wool and caulk",
        "Remove food sources - store food in sealed containers",
        "Eliminate nesting materials and hiding spots",
        "Place snap traps along walls where you see droppings",
        "Use multiple traps - at least 6-12 for a typical infestation",
      ],
      placement:
        "Place traps perpendicular to walls with trigger end toward the wall. Mice run along edges.",
      bait: "Peanut butter, chocolate, dried fruit, or bacon. Change bait every 2-3 days if not successful.",
    },
    materials: {
      traps: [
        "Snap traps (Victor Original Wood traps work well)",
        "Multiple-catch traps for heavy infestations",
      ],
      sealants: ["Steel wool (Brillo pads work)", "Expanding foam sealant", "Hardware cloth for larger openings"],
      storage: ["Airtight containers for food storage", "Metal or thick plastic containers"],
      where: "Hardware stores, Amazon, Walmart. Look for Victor, Tomcat, or JT Eaton brands.",
    },
    safety: {
      handling: "Always wear gloves when handling traps, dead mice, or cleaning droppings",
      cleanup: "Spray droppings with disinfectant before sweeping - never dry sweep mouse droppings",
      disposal: "Double-bag dead mice and droppings in plastic bags before trash disposal",
      disinfection: "Clean surfaces with bleach solution (1 part bleach to 10 parts water)",
      disease:
        "Mice can carry hantavirus, salmonella, and other diseases. Take cleanup seriously.",
    },
  },
  {
    slug: "rats",
    category: "rodents",
    name: "Rats",
    scientific: "Norway & Roof rats",
    tagline: "Larger, smarter, and more cautious than mice",
    quickSigns: "Large droppings, grease marks, burrows, strong odor",
    identification: {
      size: "Large - 6 to 9 inches long (not including tail)",
      appearance: "Brown to gray fur, smaller ears relative to head, blunt snout",
      distinguishing:
        "Very cautious - will avoid new objects for days or weeks, much smarter than mice",
    },
    habitat: {
      preferred:
        "Basements, sewers, ground level areas (Norway rats) or attics, upper levels (Roof rats)",
      nesting: "Burrows outdoors, wall voids, under structures, in attics",
      materials: "Shredded materials, debris, insulation",
      signs: "Large entry holes (1/2 inch), gnaw marks, grease marks along walls",
    },
    behavior: {
      activity: "Primarily nighttime, very routine in their travel patterns",
      territory: "Larger range than mice - up to 150 feet from nest",
      social: "Live in colonies with strict hierarchy",
      reproduction:
        "Fewer litters than mice but larger - 4-6 litters per year with 6-12 babies",
    },
    droppings: {
      appearance: "Large, dark capsule-shaped pellets about 1/2 to 3/4 inch long",
      quantity: "20-50 droppings per day per rat",
      location: "Along travel routes, near feeding areas, in hidden spaces",
      freshness: "Fresh droppings are dark and shiny, older ones are dull and hard",
    },
    treatment: {
      strategy:
        "Patience is key - rats are trap-shy. Focus on exclusion and slow introduction of traps",
      steps: [
        "Seal entry points larger than 1/2 inch with steel wool and cement",
        "Remove outdoor food sources and harborage",
        "Pre-bait traps for several days without setting them",
        "Use larger, more sensitive traps than for mice",
        "Place fewer traps but in strategic locations",
      ],
      placement:
        "Along established runways, near walls, but give rats space to approach cautiously",
      bait: "Dried fruit, nuts, bacon, or wet cat food. Rats prefer fresh bait.",
    },
    materials: {
      traps: ["Large snap traps (Victor Rat traps)", "Multiple-catch rat traps for outdoor use"],
      sealants: ["Steel wool and concrete mix", "Hardware cloth (1/4 inch mesh)", "Metal flashing for exclusion"],
      storage: ["Secure garbage cans with tight lids", "Metal storage containers"],
      where:
        "Professional pest control supply stores often have better rat traps than retail stores.",
    },
    safety: {
      handling:
        "Use thick gloves - rats can bite through thin gloves and carry more dangerous diseases",
      cleanup:
        "Full protective equipment for large infestations - mask, gloves, eye protection",
      disposal: "Dispose of rats in sealed bags, check local regulations for disposal",
      disinfection: "Thorough disinfection with commercial grade disinfectants",
      disease:
        "Rats carry serious diseases including leptospirosis, rat-bite fever, and plague in some areas",
    },
  },
  {
    slug: "ants",
    category: "insects",
    name: "Ants",
    scientific: "Various species",
    tagline: "Social insects that follow scent trails",
    quickSigns: "Trails, small piles of dirt, sweet/greasy food attraction",
    identification: {
      size: "Varies by species - 1/16 to 1/2 inch long",
      appearance: "Three distinct body sections, six legs, elbowed antennae",
      distinguishing:
        "Follow chemical trails in organized lines, different species prefer different foods",
    },
    habitat: {
      preferred: "Moist areas near food sources, cracks and crevices",
      nesting: "Wall voids, under flooring, in soil near foundations, behind baseboards",
      materials: "Soil, wood particles, plant matter for nest construction",
      signs: "Ant trails, small piles of excavated dirt, sweet or greasy food attraction",
    },
    behavior: {
      activity: "Most active during warmer parts of day, follow scent trails",
      territory: "Forage in expanding circles from nest, lay down pheromone trails",
      social: "Highly organized colonies with specific roles - workers, soldiers, queen",
      reproduction: "Queen produces eggs continuously, colony can have multiple queens",
    },
    droppings: {
      appearance: "Tiny, barely visible specks near nesting areas",
      quantity: "Individual droppings hard to detect, look for activity areas instead",
      location: "Around nest entrances, along trails",
      freshness: "Focus on live ant activity rather than droppings for identification",
    },
    treatment: {
      strategy:
        "Bait the workers to take poison back to colony - never spray the trail directly",
      steps: [
        "Identify ant species and food preference (sweet vs protein/grease)",
        "Place appropriate baits along ant trails",
        "Do not clean trails immediately - let workers follow them to bait",
        "Seal entry points after colony elimination",
        "Remove attractive food sources and moisture",
      ],
      placement: "Place baits near trails but not directly on them - let ants find the bait",
      bait: "Sweet baits for sugar ants, protein baits for grease ants. Rotate baits if one stops working.",
    },
    materials: {
      traps: [
        "Liquid ant baits (Terro brand for sweet-feeding ants)",
        "Gel baits for protein-feeding ants",
        "Granular baits for outdoor colonies",
      ],
      sealants: ["Caulk for cracks and entry points", "Weather stripping for doors and windows"],
      storage: [
        "Sealed containers for sugar, pet food, and other attractants",
        "Regular cleaning supplies to remove trails",
      ],
      where:
        "Most effective baits available at hardware stores and online. Avoid grocery store sprays.",
    },
    safety: {
      handling: "Keep baits away from children and pets - use bait stations when possible",
      cleanup: "Clean up dead ants but leave trails intact until colony is eliminated",
      disposal: "Dispose of old baits according to label directions",
      disinfection: "Clean surfaces to remove pheromone trails after treatment is complete",
      disease: "Most ants are more nuisance than health threat, but some can contaminate food",
    },
  },
  {
    slug: "spiders",
    category: "insects",
    name: "House Spiders",
    scientific: "Common house spiders",
    tagline: "Predators that hunt other insects",
    quickSigns: "Webs, egg sacs, shed skins, live sightings",
    identification: {
      size: "Varies widely - 1/4 to 1 inch body length",
      appearance: "Eight legs, two body segments, various colors and patterns",
      distinguishing: "Web patterns help identify species - orb webs, cobwebs, funnel webs",
    },
    habitat: {
      preferred: "Quiet, undisturbed areas with insect activity",
      nesting: "Corners, basements, attics, closets, garages",
      materials: "Silk webs for hunting and shelter",
      signs: "Webs, egg sacs, shed skins, live spiders",
    },
    behavior: {
      activity: "Most active at night, hunt insects or wait in webs",
      territory: "Individual territories, but multiple spiders indicate good hunting grounds",
      social: "Mostly solitary except during mating",
      reproduction: "Lay egg sacs containing dozens to hundreds of eggs",
    },
    droppings: {
      appearance: "Tiny dark spots, often mistaken for dirt or fly specks",
      quantity: "Small amounts near web areas and resting spots",
      location: "Below webs, in corners, along baseboards",
      freshness: "Fresh droppings may have white uric acid component",
    },
    treatment: {
      strategy: "Reduce insect prey and eliminate hiding spots - no insects means no spiders",
      steps: [
        "Vacuum up webs, spiders, and egg sacs regularly",
        "Reduce other insect populations that spiders feed on",
        "Eliminate clutter and hiding spots",
        "Seal cracks and entry points",
        "Use residual insecticides in problem areas if needed",
      ],
      placement: "Focus treatment on web-building areas and spider hiding spots",
      bait: "Spiders are predators - eliminate their insect prey instead of using baits",
    },
    materials: {
      traps: [
        "Sticky traps for monitoring and catching wandering spiders",
        "Vacuum cleaner for immediate removal",
      ],
      sealants: ["Caulk for cracks where spiders hide", "Weather stripping for entry points"],
      storage: ["Sealed storage to reduce hiding spots", "Regular cleaning supplies for web removal"],
      where:
        "Basic supplies at any hardware store. Focus on exclusion rather than expensive treatments.",
    },
    safety: {
      handling: "Avoid handling spiders directly - use vacuum or long tool for removal",
      cleanup: "Vacuum webs and spiders, dispose of vacuum contents immediately",
      disposal: "Seal and dispose of vacuum contents or captured spiders",
      disinfection: "Regular cleaning reduces spider-attracting insects",
      disease: "Most house spiders are harmless, but identify dangerous species in your area",
    },
  },
  {
    slug: "cockroaches",
    category: "insects",
    name: "Cockroaches",
    scientific: "German & American roaches",
    tagline: "Resilient scavengers active at night",
    quickSigns: "Dark droppings, musty odor, egg cases, shed skins",
    identification: {
      size: "German: 1/2 to 5/8 inch, American: 1 to 2 inches",
      appearance: "Flat, oval bodies, long antennae, brown to reddish-brown color",
      distinguishing:
        "German roaches have two dark stripes behind head, American roaches are larger and mahogany colored",
    },
    habitat: {
      preferred: "Warm, moist areas near food and water sources",
      nesting: "Kitchen and bathroom areas, behind appliances, in wall voids",
      materials: "Cracks and crevices, paper, cardboard for harborage",
      signs: "Dark droppings, musty odor, egg cases (oothecae), shed skins",
    },
    behavior: {
      activity: "Primarily nocturnal - seeing them during day indicates heavy infestation",
      territory: "Stay close to food, water, and warmth - rarely venture far from these",
      social: "Aggregate in groups, communicate through pheromones",
      reproduction:
        "German roaches reproduce rapidly - can go from few to thousands in months",
    },
    droppings: {
      appearance: "Small, dark, cylindrical pellets or coffee-ground-like specks",
      quantity: "Large amounts in harborage areas and along travel routes",
      location: "Kitchen drawers, behind appliances, in corners, near water sources",
      freshness: "Fresh droppings are darker, older ones fade to brown",
    },
    treatment: {
      strategy: "Integrated approach - sanitation, exclusion, and targeted baiting",
      steps: [
        "Deep cleaning to remove food residue and grease",
        "Eliminate water sources and repair leaks",
        "Place gel baits in cracks and crevices where roaches hide",
        "Use boric acid dust in wall voids and hidden areas",
        "Seal cracks and entry points",
        "Monitor with sticky traps",
      ],
      placement: "Focus on kitchen and bathroom areas, behind appliances, in warm moist areas",
      bait: "Protein and grease-based baits work best - peanut butter, bacon grease",
    },
    materials: {
      traps: [
        "Gel baits (Advion, Combat, or Maxforce brands)",
        "Boric acid powder for dusting",
        "Sticky traps for monitoring",
      ],
      sealants: ["Caulk for cracks and crevices", "Foam sealant for larger gaps"],
      storage: ["Airtight food storage containers", "Cleaning supplies for deep sanitation"],
      where:
        "Professional-grade baits online or pest control supply stores work better than retail sprays.",
    },
    safety: {
      handling: "Wear gloves and mask when applying treatments in confined spaces",
      cleanup: "Vacuum dead roaches and egg cases, dispose of vacuum contents",
      disposal: "Double-bag all roach-related debris",
      disinfection: "Thorough cleaning with bleach solution in affected areas",
      disease: "Cockroaches spread bacteria, trigger asthma, and contaminate food surfaces",
    },
  },
];

export function getPest(slug) {
  return pests.find((p) => p.slug === slug);
}

export function getCategory(id) {
  return categories.find((c) => c.id === id);
}

export function pestsInCategory(id) {
  return pests.filter((p) => p.category === id);
}
