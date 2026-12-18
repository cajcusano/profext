// Options for the diagnosis flow and the per-option knowledge the engine reasons over.
// Ported from the original Anything app.


export const homeTypes = [
  {
    id: "single-family",
    label: "Single family home",
    description: "Detached house",
    concerns: ["Foundation perimeter", "Attic and roof access", "Yard and landscaping"],
    advantages: ["Full control over exterior", "Can seal all entry points"],
  },
  {
    id: "apartment",
    label: "Apartment",
    description: "Multi-unit building",
    concerns: ["Shared walls", "Neighbor activity", "Limited exterior access"],
    advantages: ["Landlord responsibility", "Professional management"],
  },
  {
    id: "condo",
    label: "Condo",
    description: "Owned unit in shared building",
    concerns: ["Shared structures", "HOA restrictions", "Common areas"],
    advantages: ["Shared pest control costs", "Building-wide treatments"],
  },
  {
    id: "townhouse",
    label: "Townhouse",
    description: "Attached home",
    concerns: ["Shared walls", "Connected units", "Limited yard access"],
    advantages: ["Some exterior control", "Neighbor coordination possible"],
  },
  {
    id: "mobile",
    label: "Mobile home",
    description: "Manufactured home",
    concerns: ["Undercarriage access", "Skirting gaps", "Plumbing penetrations"],
    advantages: ["Smaller footprint", "Easier to inspect"],
  },
  {
    id: "other",
    label: "Other",
    description: "Different type of dwelling",
    concerns: ["Unique structure considerations", "Custom entry points"],
    advantages: ["Tailored solutions needed"],
  },
];

export const rooms = [
  {
    id: "kitchen",
    label: "Kitchen",
    description: "Counters, cabinets, under sink",

    risks: ["Food sources", "Water access", "Warmth from appliances"],
    commonPests: ["Ants", "Cockroaches", "Mice", "Fruit flies"],
    priority: "High",
  },
  {
    id: "bathroom",
    label: "Bathroom",
    description: "Sinks, tubs, behind toilet",

    risks: ["Moisture", "Plumbing leaks", "Dark spaces"],
    commonPests: ["Silverfish", "Drain flies", "Cockroaches", "Spiders"],
    priority: "Medium",
  },
  {
    id: "basement",
    label: "Basement",
    description: "Below ground level",

    risks: ["Humidity", "Foundation cracks", "Storage clutter"],
    commonPests: ["Spiders", "Centipedes", "Mice", "Crickets"],
    priority: "High",
  },
  {
    id: "attic",
    label: "Attic",
    description: "Upper level/roof space",

    risks: ["Roof access points", "Insulation", "Ventilation gaps"],
    commonPests: ["Mice", "Rats", "Bats", "Wasps"],
    priority: "High",
  },
  {
    id: "bedroom",
    label: "Bedroom",
    description: "Sleeping areas",

    risks: ["Fabric materials", "Clutter", "Food residue"],
    commonPests: ["Bed bugs", "Carpet beetles", "Spiders"],
    priority: "High",
  },
  {
    id: "living-room",
    label: "Living room",
    description: "Common areas",

    risks: ["Furniture", "Plants", "Entry points"],
    commonPests: ["Spiders", "Ants", "Flies"],
    priority: "Medium",
  },
  {
    id: "garage",
    label: "Garage",
    description: "Vehicle storage",

    risks: ["Outdoor access", "Storage items", "Gaps under doors"],
    commonPests: ["Spiders", "Mice", "Ants", "Crickets"],
    priority: "Medium",
  },
  {
    id: "crawlspace",
    label: "Crawl space",
    description: "Under house",

    risks: ["High moisture", "Poor ventilation", "Foundation access"],
    commonPests: ["Termites", "Spiders", "Mice", "Snakes"],
    priority: "Critical",
  },
  {
    id: "walls",
    label: "Inside walls",
    description: "Hearing sounds in walls",

    risks: ["Hidden pathways", "Insulation", "Electrical wiring"],
    commonPests: ["Mice", "Rats", "Termites", "Carpenter ants"],
    priority: "Critical",
  },
  {
    id: "multiple",
    label: "Multiple areas",
    description: "Seen in several places",

    risks: ["Widespread infestation", "Multiple entry points", "Established colony"],
    commonPests: ["Varies - likely established infestation"],
    priority: "Critical",
  },
];

export const signs = [
  { id: "droppings", label: "Droppings", description: "Small dark pellets or stains" },
  { id: "dead-insect", label: "Dead insects", description: "Found dead bugs or beetles" },
  { id: "dead-rodent", label: "Dead rodent", description: "Found dead mouse or rat" },
  { id: "live-sighting", label: "Live sighting", description: "Saw pest moving around" },
  { id: "smell", label: "Unusual smell", description: "Musty or ammonia-like odor" },
  { id: "sounds", label: "Sounds", description: "Scratching or scurrying noises" },
  { id: "damage", label: "Property damage", description: "Chewed wires, wood, or fabric" },
  { id: "nests", label: "Nests or webs", description: "Found nests, webs, or eggs" },
  { id: "trails", label: "Trails or tracks", description: "Grease marks or footprints" },
  { id: "bites", label: "Bites or stings", description: "Bites on skin or pets" },
];

export const getHomeType = (id) => homeTypes.find((h) => h.id === id);
export const getRoom = (id) => rooms.find((r) => r.id === id);
export const getSign = (id) => signs.find((s) => s.id === id);
