export type ProjectCategory =
  | "Commercial"
  | "Residential"
  | "Infrastructure"
  | "Industrial";

export interface HeroSlide {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  location: string;
  spec: string;
  href: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  standards: string[];
  deliverables: string[];
  idealFor: string;
  leadTime: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  area: string;
  status: string;
  image: string;
  summary: string;
  structuralSystem: string;
  foundationType: string;
  concreteGrade: string;
  clearSpan: string;
  challenge: string;
  solution: string;
  highlights: string[];
}

export interface JournalPost {
  slug: string;
  index: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorRole: string;
  sections: { heading: string; body: string }[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
}

export const COMPANY_INFO = {
  name: "Shrheyas Structural Developers",
  shortName: "SHRHEYAS",
  tagline: "Precision Structural Engineering & Turnkey Construction",
  founded: "2008",
  email: "projects@shrheyasstructuraldevelopers.com",
  phone: "+91 9677477499",
  address: "30 Annie Besant Street, VOC nagar Muthialpet Puducherry 605003 India",
  hours: "Mon – Sat · 09:00 – 18:30 IST",
  coordinates: "11°56'43.9 N, 79°49'59.6 E",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-01",
    index: "01",
    eyebrow: "STRUCTURAL EPC · COMMERCIAL HIGH-RISE",
    title: "Engineering Monolithic Skylines With Architectural Clarity",
    subtitle:
      "Post-tensioned concrete cores, cantilevered steel frames, and turnkey structural execution built to endure generations.",
    image: "/images/hero-tower.jpg",
    location: "Bengaluru Financial District",
    spec: "G+24 · 420,000 SQ.FT · PT FLAT SLAB",
    href: "/projects/aurelia-commercial-tower",
  },
  {
    id: "slide-02",
    index: "02",
    eyebrow: "CIVIC & CULTURAL ARCHITECTURE",
    title: "Monumental Concrete Spans Shaped Around Light & Load",
    subtitle:
      "From long-span precast colonnades to seismic-resilient civic pavilions, every structural joint is resolved before site mobilization.",
    image: "/images/hero-pavilion.jpg",
    location: "Hyderabad Arts & Civic Precinct",
    spec: "28M CANTILEVER · FAIR-FACED M50 CONCRETE",
    href: "/projects/deccan-civic-pavilion",
  },
  {
    id: "slide-03",
    index: "03",
    eyebrow: "INDUSTRIAL & INNOVATION CAMPUSES",
    title: "High-Span Steel & Precast Systems Built On Schedule",
    subtitle:
      "BIM-coordinated structural fabrication and zero-defect site QA for corporate campuses, cleanrooms, and logistics hubs.",
    image: "/images/project-campus.jpg",
    location: "Pune Chakan Tech Corridor",
    spec: "36M DIAGRID SPAN · PEB + COMPOSITE DECK",
    href: "/projects/kalyani-innovation-campus",
  },
];

export const DISCIPLINE_MARQUEE = [
  "POST-TENSIONED CONCRETE",
  "STRUCTURAL STEEL FRAMES",
  "TURNKEY COMMERCIAL EPC",
  "DEEP PILING & SHORING",
  "SEISMIC RETROFITTING",
  "BIM LEVEL 400 MODELING",
  "ARCHITECTURAL RESIDENCES",
  "HIGH-SPAN PRECAST BRIDGES",
];

export const KEY_METRICS = [
  {
    value: "18+",
    label: "Years of Structural Practice",
    detail: "Continuous civil, RCC, and composite steel delivery since 2008",
  },
  {
    value: "142",
    label: "Completed Structures",
    detail: "Commercial towers, industrial parks, civic bridges & residences",
  },
  {
    value: "4.6M",
    label: "Sq. Ft. Built & Engineered",
    detail: "Across South and West India with full QA/QC traceability",
  },
  {
    value: "100%",
    label: "Structural Code Compliance",
    detail: "Third-party proof-checked designs & ultrasonic concrete testing",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "structural-engineering-rcc",
    index: "01",
    title: "Structural Engineering & RCC Design",
    shortTitle: "Structural & RCC Design",
    tagline: "Finite-element analysis, post-tensioned slabs, and seismic resilience.",
    description:
      "We partner with architects and institutional developers from concept schematic stage to deliver lean, constructible structural systems. Every beam, shear wall, and transfer girder is modeled in ETABS, SAFE, and Revit BIM to eliminate clashes before excavation begins.",
    image: "/images/studio-workspace.jpg",
    standards: ["IS 456:2000", "IS 1893 Seismic", "ACI 318", "Eurocode 2"],
    deliverables: [
      "Geotechnical foundation recommendations & pile capacity schedules",
      "3D ETABS / STAAD structural analysis & wind/seismic load modeling",
      "Post-tensioned flat slab & transfer girder detailing",
      "Good-for-Construction (GFC) bar-bending schedules & BIM coordination",
    ],
    idealFor: "High-rise commercial towers, multi-basement urban plots, and signature architectural cantilevers.",
    leadTime: "3 – 6 Weeks Design & Proof-Check",
  },
  {
    slug: "commercial-industrial-epc",
    index: "02",
    title: "Commercial & Industrial EPC Construction",
    shortTitle: "Commercial & Industrial",
    tagline: "End-to-end civil, structural steel, and facade shell-and-core execution.",
    description:
      "Shrheyas executes complex commercial headquarters, R&D campuses, and high-bay manufacturing facilities under single-point EPC accountability. Our in-house site engineering teams manage slip-form cores, tower cranes, structural steel erection, and MEP coordination.",
    image: "/images/project-campus.jpg",
    standards: ["IS 800:2007", "AISC 360", "IGBC Gold/Platinum", "ISO 9001:2015"],
    deliverables: [
      "Deep excavation, diaphragm walls & anchored secant piling",
      "Composite steel-concrete decking & long-span space trusses",
      "Batching-plant concrete QA with cube & non-destructive testing",
      "Turnkey facade glazing integration & statutory commissioning",
    ],
    idealFor: "Corporate campuses, IT parks, pharmaceutical facilities, and automated logistics hubs.",
    leadTime: "10 – 24 Months Turnkey Delivery",
  },
  {
    slug: "turnkey-luxury-residences",
    index: "03",
    title: "Turnkey Architectural Residences",
    shortTitle: "Luxury Residences",
    tagline: "Board-formed architectural concrete, travertine stonework, and bespoke villas.",
    description:
      "Private residences demand structural precision paired with tactile craftsmanship. We translate ambitious architectural drawings—floating staircases, pillarless living pavilions, and rooftop infinity pools—into watertight, low-maintenance concrete and stone homes.",
    image: "/images/project-residence.jpg",
    standards: ["Fair-Faced Concrete", "Zero-Leakage Basement Spec", "Thermal Envelope"],
    deliverables: [
      "Architectural exposed concrete formwork & shuttering execution",
      "Cantilevered structural slabs & concealed steel mullions",
      "Natural stone cladding, acoustic glazing & bespoke joinery",
      "Integrated solar, rainwater harvesting & smart home rough-ins",
    ],
    idealFor: "Private villa estates, boutique multi-dwelling residences, and hospitality retreats.",
    leadTime: "12 – 18 Months End-to-End",
  },
  {
    slug: "infrastructure-seismic-retrofitting",
    index: "04",
    title: "Infrastructure & Seismic Retrofitting",
    shortTitle: "Infrastructure & Retrofit",
    tagline: "Prestressed bridges, structural audits, and carbon-fiber strengthening.",
    description:
      "Extending the service life of urban infrastructure and existing industrial assets requires forensic engineering. We perform non-destructive structural health diagnostics, FRP wrapping, steel jacketing, and execute mid-span civic bridges and retaining structures.",
    image: "/images/project-infrastructure.jpg",
    standards: ["IRC:112", "IS 15988 Seismic Retrofit", "ASTM C881", "OHSAS 45001"],
    deliverables: [
      "Rebound hammer, UPV & half-cell potential structural health audits",
      "CFRP / GFRP carbon-fiber column & beam strengthening",
      "Prestressed precast box-girder viaducts & retaining walls",
      "Load-testing instrumentation & structural fitness certification",
    ],
    idealFor: "Municipal overpasses, heritage adaptive reuse, and plant capacity upgrades.",
    leadTime: "4 – 16 Weeks Phased Execution",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aurelia-commercial-tower",
    index: "01",
    title: "Aurelia Financial Tower",
    category: "Commercial",
    location: "Bengaluru, KA",
    year: "2025",
    area: "420,000 sq. ft.",
    status: "Completed",
    image: "/images/hero-tower.jpg",
    summary:
      "A 24-storey Grade-A commercial tower anchored by a double-basement diaphragm wall and column-free 14-meter post-tensioned office floorplates.",
    structuralSystem: "Dual RCC Core + Post-Tensioned Flat Slabs",
    foundationType: "1.2m Bored Cast-in-Situ Friction Piles (28m Depth)",
    concreteGrade: "M60 Self-Compacting Core / M45 Floor Slabs",
    clearSpan: "14.2m Column-Free Perimeter Zone",
    challenge:
      "High water table adjacent to existing metro utility corridors demanded zero lateral ground movement during the 11-meter deep triple-basement excavation.",
    solution:
      "Executed top-down secant pile shoring with multi-level prestressed ground anchors, paired with jump-form core construction that shaved 11 weeks off the structural shell schedule.",
    highlights: [
      "IGBC Platinum Pre-Certified structural envelope",
      "11 weeks ahead of baseline shell-and-core milestone",
      "Cantilevered sky-terrace at Level 16 with concealed steel trusses",
    ],
  },
  {
    slug: "deccan-civic-pavilion",
    index: "02",
    title: "Deccan Civic Cultural Pavilion",
    category: "Infrastructure",
    location: "Hyderabad, TS",
    year: "2025",
    area: "145,000 sq. ft.",
    status: "Completed",
    image: "/images/hero-pavilion.jpg",
    summary:
      "Monumental fair-faced concrete colonnades and a 28-meter cantilevered steel-concrete roof canopy sheltering an open-air civic forum.",
    structuralSystem: "Post-Tensioned Concrete Colonnades & Steel Roof Box",
    foundationType: "Isolated Rock-Socketed Pad Footings",
    concreteGrade: "M50 Architectural White-Cement Blend",
    clearSpan: "28.0m Unbraced Public Plaza Canopy",
    challenge:
      "Achieving uniform architectural concrete finish without visible tie-rod patches across 12-meter-tall slender structural blades.",
    solution:
      "Engineered custom phenolic steel-backed formwork panels with concealed post-tensioning ducts and temperature-controlled night pours.",
    highlights: [
      "Zero plaster or surface paint across 90% of interior structural soffits",
      "Integrated acoustic baffles within the structural steel ceiling coffers",
      "Withstands 47 m/s peak wind uplift via anchored rock bolts",
    ],
  },
  {
    slug: "kalyani-innovation-campus",
    index: "03",
    title: "Kalyani R&D Innovation Campus",
    category: "Industrial",
    location: "Pune, MH",
    year: "2024",
    area: "310,000 sq. ft.",
    status: "Completed",
    image: "/images/project-campus.jpg",
    summary:
      "High-span structural steel diagrid campus integrating heavy precision-testing bays with daylight-filled engineering studios.",
    structuralSystem: "Tubular Steel Diagrid + Composite Metal Deck",
    foundationType: "Stepped Raft & Heavy Machine Vibration-Isolated Pads",
    concreteGrade: "M40 Fiber-Reinforced Superflat Industrial Slab",
    clearSpan: "36.0m Clear Testing Hall Bay",
    challenge:
      "Eliminating floor vibration transmission between heavy CNC prototyping floors and sensitive optical metrology labs overhead.",
    solution:
      "Separated structural framing joints with elastomeric isolation bearings and poured a laser-screeded 300mm steel-fiber-reinforced superflat slab.",
    highlights: [
      "FM2 superflat floor tolerance across 180,000 sq. ft.",
      "42% lower embodied carbon using 85% recycled structural steel",
      "Delivered turnkey from piling to MEP commissioning in 14 months",
    ],
  },
  {
    slug: "verandah-stone-residence",
    index: "04",
    title: "The Cantilevered Stone Residence",
    category: "Residential",
    location: "Whitefield, Bengaluru",
    year: "2024",
    area: "11,800 sq. ft.",
    status: "Completed",
    image: "/images/project-residence.jpg",
    summary:
      "A two-storey private residence defined by 6.5-meter cantilevered board-formed concrete slabs floating above a travertine courtyard pool.",
    structuralSystem: "Concealed Structural Steel + Post-Tensioned RCC Slabs",
    foundationType: "Reinforced Strip & Mat Foundation",
    concreteGrade: "M35 Architectural Board-Formed Concrete",
    clearSpan: "11.5m Corner-Free Living Pavilion",
    challenge:
      "Supporting an upper-level master suite cantilever over a cornerless glass living room with zero dropped beams interrupting the ceiling plane.",
    solution:
      "Embedded 450mm deep post-tensioned flat bands alongside high-strength rolled steel edge sections hidden within the upper parapet wall.",
    highlights: [
      "Corner-free motorized pocketing glass spans 11.5 meters",
      "Custom Douglas-fir plank formwork texture preserved in seal-coated concrete",
      "Integrated 42,000L subterranean rainwater harvesting cistern",
    ],
  },
  {
    slug: "outer-ring-viaduct-link",
    index: "05",
    title: "Koramangala Grade-Separator Viaduct",
    category: "Infrastructure",
    location: "Bengaluru, KA",
    year: "2023",
    area: "1.4 km Elevated Corridor",
    status: "Completed",
    image: "/images/project-infrastructure.jpg",
    summary:
      "Precast segmental box-girder elevated corridor and composite steel arch span erected over live urban arterial intersections.",
    structuralSystem: "Precast Segmental Box Girder & Steel Truss Arch",
    foundationType: "1.5m Diameter Cast-in-Situ Rock Piles",
    concreteGrade: "M55 High-Performance Sulfate-Resistant Concrete",
    clearSpan: "52.0m Main Intersection Steel Arch Span",
    challenge:
      "Minimizing daytime traffic disruption while launching 45-ton precast concrete segments above active underground utility lines.",
    solution:
      "Utilized off-site match-cast yard fabrication and overnight overhead launching gantries with real-time fiber-optic strain monitoring.",
    highlights: [
      "Zero major traffic closure windows during daytime peak hours",
      "100-year design service life per IRC:112 durability specifications",
      "Passed 125% static & dynamic proof-load bridge testing",
    ],
  },
  {
    slug: "orion-tech-headquarters",
    index: "06",
    title: "Orion Logistics & Cold-Chain Hub",
    category: "Industrial",
    location: "Sriperumbudur, TN",
    year: "2024",
    area: "540,000 sq. ft.",
    status: "In Progress",
    image: "/images/studio-workspace.jpg",
    summary:
      "Pre-engineered wide-span logistics facility engineered for 16-meter high-bay automated racking and rooftop solar array loading.",
    structuralSystem: "Tapered PEB Portal Frames + Braced Mezzanine",
    foundationType: "Combined Pile Caps on Compacted Engineered Fill",
    concreteGrade: "M40 Vacuum-Dewatered Shrinkage-Compensated Slab",
    clearSpan: "40.0m Clear Portal Frame Module",
    challenge:
      "Controlling slab curling and joint spalling under continuous 9-ton forklift wheel loads and rapid thermal cycling.",
    solution:
      "Designed a jointless post-tensioned ground slab with armored steel expansion joints and automated moisture barrier membranes.",
    highlights: [
      "Supports 1.8 MWp rooftop photovoltaic array dead & wind load",
      "Automated FM1 racking aisle floor levelness compliance",
      "Rainwater retention ponds recharging 100% of roof runoff",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    index: "01",
    phase: "FEASIBILITY & GEOTECHNICS",
    title: "Soil Diagnostics & Structural Strategy",
    description:
      "Borehole profiling, seismic site classification, and structural framing options compared by cost per sq. ft., column grid efficiency, and build speed.",
  },
  {
    index: "02",
    phase: "BIM & FINITE-ELEMENT DESIGN",
    title: "Clash-Free Digital Twin Engineering",
    description:
      "Full 3D structural modeling in ETABS and Revit BIM Level 400—integrating post-tension profiles, steel gussets, and MEP penetrations before ground break.",
  },
  {
    index: "03",
    phase: "EXECUTION & SITE QA/QC",
    title: "Controlled Civil & Steel Delivery",
    description:
      "Dedicated project engineers oversee batching-plant mixes, rebar laser-checks, ultrasonic weld testing, and daily progress telemetry.",
  },
  {
    index: "04",
    phase: "COMMISSIONING & HANDOVER",
    title: "Load Audits & As-Built Documentation",
    description:
      "Non-destructive concrete verification, waterproofing flood tests, structural fitness certification, and complete digital as-built archives.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-01",
    quote:
      "Shrheyas re-engineered our commercial tower core into a post-tensioned flat slab system that reduced floor-to-floor dead load by 18% and brought our topping-out milestone eleven weeks ahead of schedule.",
    author: "Arjun Deshmukh",
    role: "Managing Director",
    company: "Aurelia Urban Holdings",
    project: "Aurelia Financial Tower",
  },
  {
    id: "t-02",
    quote:
      "As architects, finding a contractor who respects 6-millimeter formwork reveals and board-formed concrete tolerances is rare. Shrheyas executes structural drawings like fine furniture.",
    author: "Meera Subramanian",
    role: "Principal Architect",
    company: "Studio Vastu & Form",
    project: "The Cantilevered Stone Residence",
  },
  {
    id: "t-03",
    quote:
      "Their BIM coordination eliminated hundreds of MEP-to-truss clashes before our structural steel even left the fabrication yard. Zero rework across 310,000 square feet.",
    author: "Vikramaditya Kulkarni",
    role: "VP Infrastructure",
    company: "Kalyani Precision Systems",
    project: "Kalyani R&D Innovation Campus",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "post-tensioned-transfer-girders-high-rise",
    index: "01",
    category: "STRUCTURAL SYSTEMS",
    date: "November 2026",
    readTime: "5 min read",
    title: "Post-Tensioned Transfer Girders in Urban Mixed-Use Towers",
    excerpt:
      "How shifting column grids between retail podiums and office towers can be resolved without sacrificing basement headroom or concrete economy.",
    image: "/images/hero-tower.jpg",
    author: "Raghavendra Rao",
    authorRole: "Chief Structural Principal",
    sections: [
      {
        heading: "The Podium-to-Tower Column Transition Problem",
        body: "Urban commercial developments routinely pair column-free retail lobbies and parking ramps at lower levels with tighter residential or office grids above. Traditional reinforced concrete transfer beams often reach 2.4 meters in depth, consuming valuable floor height and driving up rebar congestion.",
      },
      {
        heading: "Staged Post-Tensioning & Constructibility",
        body: "By introducing multi-stage unbonded or bonded post-tensioning tendons within 1.4-meter transfer girders, upward balancing forces counteract dead load deflection progressively as upper floors are cast. Careful tendon profile sequencing prevents early-age cracking while opening up cleaner MEP routing corridors.",
      },
      {
        heading: "Field Verification & Deflection Telemetry",
        body: "At Shrheyas, every transfer level is instrumented with vibrating-wire strain gauges during de-shuttering so observed camber matches our finite-element predictions within 2 millimeters.",
      },
    ],
  },
  {
    slug: "seismic-resilience-beyond-code-minimums",
    index: "02",
    category: "SEISMIC ENGINEERING",
    date: "October 2026",
    readTime: "4 min read",
    title: "Designing Commercial Frames Beyond Minimum Seismic Code Compliance",
    excerpt:
      "Why performance-based ductility detailing and confinement reinforcement protect business continuity—not only structural life safety.",
    image: "/images/hero-pavilion.jpg",
    author: "Ananya Krishnan",
    authorRole: "Lead Seismic & BIM Engineer",
    sections: [
      {
        heading: "Life Safety vs. Immediate Occupancy",
        body: "Conventional building codes ensure a structure does not collapse under a rare seismic event, yet non-structural damage and residual drift can still render a facility unusable for months. Performance-based design targets controlled plastic hinge zones and immediate post-event operational readiness.",
      },
      {
        heading: "Special Confining Reinforcement at Beam-Column Joints",
        body: "Strict adherence to ductile detailing—closely spaced closed stirrups with 135-degree hooks, capacity-designed shear walls, and decoupled stair cores—ensures energy dissipation occurs predictably without brittle shear failure.",
      },
    ],
  },
  {
    slug: "low-carbon-scm-concrete-foundations",
    index: "03",
    category: "MATERIALS & SUSTAINABILITY",
    date: "September 2026",
    readTime: "6 min read",
    title: "Low-Carbon Blended Concrete Mixes for Deep Mass Foundations",
    excerpt:
      "Balancing GGBS and fly-ash replacement ratios to control thermal cracking in thick raft foundations while cutting embodied carbon by 34%.",
    image: "/images/project-infrastructure.jpg",
    author: "Karthik Nair",
    authorRole: "Head of QA/QC & Materials",
    sections: [
      {
        heading: "Managing Heat of Hydration in Mass Pours",
        body: "Thick mat foundations exceeding 1.5 meters generate substantial core heat during early hydration. Replacing 45% to 55% of ordinary Portland cement with Ground Granulated Blast-Furnace Slag (GGBS) lowers peak core temperatures, curbing thermal differential cracking.",
      },
      {
        heading: "56-Day Strength Maturity & Cost Efficiency",
        body: "While blended mixes gain strength slightly more gradually in the first 7 days, their 56-day compressive strength and chloride-penetration resistance outperform pure OPC mixes—delivering both longer foundation durability and lower embodied CO2 per cubic meter.",
      },
    ],
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: "Maekeshnathan, M.Sc.,",
    role: "Founder & Managing Director",
    experience: "12 Years",
    bio: "As part of Shrheyas Structural Developers Pvt. Ltd., my vision is to build lasting relationships and create structures that stand as a symbol of quality, strength, and trust.",
  },
  {
    name: "RajaRajeswary Maekeshnathan, B.E. Information Technology",
    role: "Director of Shrheyas Structural Developers",
    experience: "10 Years",
    bio: "Specializes in fast-track industrial steel erection, deep basement shoring, and zero-incident safety governance across active multi-site builds.",
  },
  {
    name: "Couppin Chanemougame, B.E., (Civil Engineer)",
    role: "Head of Department civil engineering",
    experience: "45Years",
    bio: "Couppin is an experienced Civil Engineer who has served in the Public Works Department (PWD), Government of Puducherry. With valuable experience in public infrastructure, construction, and civil engineering works, he brings strong technical knowledge, practical expertise, and a commitment to quality and excellence in every project.",
  },
];
