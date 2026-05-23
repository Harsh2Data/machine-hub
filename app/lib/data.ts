export interface SpecRow {
  specification: string;
  values: string[];
}

export interface SpecSection {
  heading: string;
  rows: SpecRow[];
}

export interface MachineSeries {
  id: string;
  name: string;
  subtitle?: string;
  description?: string;
  image?: string;
  models: string[];
  specSections: SpecSection[];
  standardAccessories: string[];
  extraAccessories?: string[];
  speciality?: string[];
}

export interface Product {
  slug: string;
  name: string;
  icon: string;
  image?: string;
  tagline: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
  accentColor: string;
  keyHighlights: string[];
  series: MachineSeries[];
}

export const products: Product[] = [
  {
    slug: "lathe-machines",
    name: "Lathe Machines",
    icon: "🔩",
    image: "/images/lathe-machine.jpg",
    tagline: "Light, Medium & Heavy Duty — precision turning for every workshop",
    description:
      "Akshar lathe machines are engineered for precision, durability, and productivity. Offered in three grades — Light Duty (AL series), Oil Gear Medium Duty (MLM series), and Heavy Duty (HLM series) — they cover every requirement from jobbing workshops to heavy industrial turning operations.",
    color: "text-teal-700",
    bgColor: "bg-teal-50",
    borderColor: "border-teal-200",
    accentColor: "bg-teal-700",
    keyHighlights: [
      "Three duty ratings: Light, Medium & Heavy",
      "Hardened bed options available (391 BHM)",
      "SKF / Timken quality bearings",
      "Metric & inch threading capability",
    ],
    series: [
      {
        id: "al-series",
        name: "Light Duty Lathe",
        subtitle: "AL Series",
        image: "/images/lathe-machine.jpg",
        description:
          "The AL series is designed for light turning work in jobbing shops, training institutes, and small workshops. With 8 spindle speeds from 40 to 950 RPM, a 1 HP motor, and bed lengths up to 6 feet, it handles a wide range of turning, facing, threading, and boring operations. The hardened bed and precision-ground spindle ensure accuracy from day one.",
        models: ["AL-1", "AL-2", "AL-3"],
        specSections: [
          {
            heading: "Bed",
            rows: [
              { specification: "Length of Bed", values: ["4½′ (1372 mm)", "5½′ (1676 mm)", "6′ (1830 mm)"] },
              { specification: "Width of Bed", values: ["9½″ (240 mm)", "9½″ (240 mm)", "9½″ (240 mm)"] },
              { specification: "Length of Gap", values: ["4″ (120 mm)", "4″ (120 mm)", "4″ (120 mm)"] },
              { specification: "Length of Gap in Front of Face Plate", values: ["4.5″ (115 mm)", "4.5″ (115 mm)", "4.5″ (115 mm)"] },
            ],
          },
          {
            heading: "Capacity",
            rows: [
              { specification: "Height of Center", values: ["7″ (177 mm)", "7″ (177 mm)", "7″ (177 mm)"] },
              { specification: "Swing Over Bed", values: ["13.5″ (343 mm)", "13.5″ (343 mm)", "13.5″ (343 mm)"] },
              { specification: "Swing Over Cross Slide", values: ["7.75″ (200 mm)", "7.75″ (200 mm)", "7.75″ (200 mm)"] },
              { specification: "Swing in Gap", values: ["21″ (535 mm)", "21″ (535 mm)", "21″ (535 mm)"] },
              { specification: "Admit Between Centers", values: ["29″ (740 mm)", "37″ (960 mm)", "46″ (1190 mm)"] },
              { specification: "Movement of Cross Slide", values: ["7″ (178 mm)", "7″ (178 mm)", "7″ (178 mm)"] },
              { specification: "Movement of Comp. Slide", values: ["4.75″ (120 mm)", "4.75″ (120 mm)", "4.75″ (120 mm)"] },
            ],
          },
          {
            heading: "Main Spindle",
            rows: [
              { specification: "Spindle Nose", values: ["60 mm × 8 TPI", "60 mm × 8 TPI", "60 mm × 8 TPI"] },
              { specification: "Spindle Bore", values: ["1.5″ (40 mm)", "1.5″ (40 mm)", "1.5″ (40 mm)"] },
              { specification: "Tapper Bore", values: ["MT-5", "MT-5", "MT-5"] },
            ],
          },
          {
            heading: "Tail Stock Spindle",
            rows: [
              { specification: "Diameter", values: ["1.5″ (38.1 mm)", "1.5″ (38.1 mm)", "1.5″ (38.1 mm)"] },
              { specification: "Morse Tapper", values: ["MT-3", "MT-3", "MT-3"] },
              { specification: "Travel", values: ["4.75″ (120 mm)", "4.75″ (120 mm)", "4.75″ (120 mm)"] },
            ],
          },
          {
            heading: "Speed",
            rows: [
              { specification: "No. of Speeds", values: ["8", "8", "8"] },
              { specification: "RPM Range (Low & High)", values: ["40 – 950", "40 – 950", "40 – 950"] },
            ],
          },
          {
            heading: "Threads",
            rows: [
              { specification: "Metric Thread", values: ["1 to 6 (13 pitches)", "1 to 6 (13 pitches)", "1 to 6 (13 pitches)"] },
              { specification: "Inch Thread", values: ["2 to 24 (19 TPI)", "2 to 24 (19 TPI)", "2 to 24 (19 TPI)"] },
              { specification: "Lead Screw", values: ["1″ (25.4 mm)", "1″ (25.4 mm)", "1″ (25.4 mm)"] },
            ],
          },
          {
            heading: "Electrical",
            rows: [
              { specification: "Motor Power", values: ["1 H.P. 3-Ph", "1 H.P. 3-Ph", "1 H.P. 3-Ph"] },
            ],
          },
          {
            heading: "Drive",
            rows: [
              { specification: "Counter to Spindle Belt", values: ["B-42", "B-42", "B-42"] },
              { specification: "Counter to Motor Belt", values: ["B-53", "B-53", "B-53"] },
            ],
          },
          {
            heading: "General",
            rows: [
              { specification: "Floor Space (L × W × H)", values: ["56″×16″×52″", "65″×16″×52″", "74″×16″×52″"] },
            ],
          },
        ],
        standardAccessories: [
          "Change Gear Box",
          "Chuck Plate",
          "Spindle Sleeve",
          "Dead Center (2 Nos.)",
          "Tool Post Key",
          "Motor Pulley",
        ],
        extraAccessories: [
          "Face Plate",
          "Steady Rest",
          "Follow Rest",
          "Water Guard",
          "Dog & True Chuck",
          "Electric Motor",
          "Coolant Pump Tank",
          "Norton Gear Box",
          "Tapper Turning Attachment",
          "Rear Tool-Post",
        ],
        speciality: [
          "Harden Bed (391 BHM)",
          "SKF or Timken Make Bearing",
          "Tailstock Spindle Harden",
          "Apron with Bushing",
          "6″ Heavy Cross Slide",
          "4″ × 4″ Tool Post",
          "Square Headstock",
          "Tray with Tool-Box (with Lock & Key)",
          "Heavy Double & Change Gears",
        ],
      },
      {
        id: "mlm-series",
        name: "Oil Gear Medium Duty",
        subtitle: "MLM Series (Hardness Gear)",
        image: "/images/lathe-machine.jpg",
        description:
          "The MLM series steps up to a fully oil-bath gearhead with hardened gears for quieter, more reliable operation under continuous production loads. The 456 mm (18″) swing over bed handles larger components, and the 52 mm spindle bore passes longer bar stock. Available in three bed lengths from 1600 mm to 2133 mm (5′-3″ to 7′).",
        models: ["MLM-2", "MLM-3", "MLM-4"],
        specSections: [
          {
            heading: "Capacity Data",
            rows: [
              { specification: "Length of Bed", values: ["1600 mm (5′-3″)", "1800 mm (6′)", "2133 mm (7′)"] },
              { specification: "Center Height", values: ["228 mm (9″)", "228 mm (9″)", "228 mm (9″)"] },
              { specification: "Maximum Swing Over Bed", values: ["456 mm (18″)", "456 mm (18″)", "456 mm (18″)"] },
              { specification: "Maximum Swing Over Carriage", values: ["257 mm (10.5″)", "257 mm (10.5″)", "257 mm (10.5″)"] },
              { specification: "Maximum Swing in Gap", values: ["260 mm (26″)", "260 mm (26″)", "260 mm (26″)"] },
              { specification: "Length of Gap in Front of Face Plate", values: ["127 mm (5″)", "127 mm (5″)", "127 mm (5″)"] },
              { specification: "Admit Between Centers", values: ["787 mm (31″)", "1016 mm (40″)", "1320 mm (52″)"] },
              { specification: "Width of Bed", values: ["280 mm (11″)", "280 mm (11″)", "280 mm (11″)"] },
              { specification: "Length of Gap", values: ["127 mm (5″)", "127 mm (5″)", "127 mm (5″)"] },
              { specification: "Spindle Nose Dia / Threads", values: ["76 mm × 6 TPI / 3″ × 6 TPI", "76 mm × 6 TPI / 3″ × 6 TPI", "76 mm × 6 TPI / 3″ × 6 TPI"] },
              { specification: "Spindle Bore", values: ["52 mm (2-1/8″)", "52 mm (2-1/8″)", "52 mm (2-1/8″)"] },
              { specification: "Taper of Center", values: ["MT-4", "MT-4", "MT-4"] },
              { specification: "Spindle Speeds No.", values: ["8", "8", "8"] },
              { specification: "Tail Stock Spindle Diameter", values: ["50 mm (2″)", "50 mm (2″)", "50 mm (2″)"] },
              { specification: "Tail Stock Travel", values: ["125 mm (5″)", "125 mm (5″)", "125 mm (5″)"] },
              { specification: "Lead Screw Dia / Threads", values: ["31 mm × 4 TPI", "31 mm × 4 TPI", "31 mm × 4 TPI"] },
              { specification: "Weight (Approx)", values: ["700 Kg", "745 Kg", "900 Kg"] },
            ],
          },
        ],
        standardAccessories: [
          "Chuck Plate",
          "Three Pin Guide",
          "Change Gear Set for Inch & mm",
          "Dead Sleeve",
          "Dead Center (2 Nos.)",
          "Motor Pulley",
        ],
      },
      {
        id: "hlm-series",
        name: "Heavy Duty Lathe",
        subtitle: "HLM Series",
        image: "/images/lathe-machine.jpg",
        description:
          "The HLM series is Akshar's flagship lathe, built for heavy industrial turning. With a 508 mm (20″) swing over bed, a massive 787 mm (31″) swing in the gap, and bed lengths stretching from 5′-6″ all the way to 12′, it handles large shafts, rolls, and heavy forgings. The 2 HP 3-phase motor and all-gear headstock deliver consistent power across all 8 speeds. Standard accessories include a full set of change gears, steady rest, follow rest, face plate, and dead centers.",
        models: ["HLM-1", "HLM-2", "HLM-3", "HLM-4", "HLM-5"],
        specSections: [
          {
            heading: "Capacity Data",
            rows: [
              { specification: "Length of Bed", values: ["1676 mm (5′-6″)", "2130 mm (7′)", "2740 mm (9′)", "3048 mm (10′)", "3657 mm (12′)"] },
              { specification: "Center Height", values: ["255 mm (10″)", "255 mm (10″)", "255 mm (10″)", "255 mm (10″)", "255 mm (10″)"] },
              { specification: "Maximum Swing Over Bed", values: ["508 mm (20″)", "508 mm (20″)", "508 mm (20″)", "508 mm (20″)", "508 mm (20″)"] },
              { specification: "Maximum Swing Over Carriage", values: ["305 mm (12″)", "305 mm (12″)", "305 mm (12″)", "305 mm (12″)", "305 mm (12″)"] },
              { specification: "Maximum Swing in Gap", values: ["787 mm (31″)", "787 mm (31″)", "787 mm (31″)", "787 mm (31″)", "787 mm (31″)"] },
              { specification: "Length of Gap in Front of Face Plate", values: ["200 mm (8″)", "200 mm (8″)", "200 mm (8″)", "200 mm (8″)", "200 mm (8″)"] },
              { specification: "Admit Between Centers", values: ["558 mm (22″)", "1015 mm (40″)", "1625 mm (52″)", "1930 mm (76″)", "2540 mm (100″)"] },
              { specification: "Width of Bed", values: ["323 mm (12-3/4″)", "323 mm (12-3/4″)", "323 mm (12-3/4″)", "323 mm (12-3/4″)", "323 mm (12-3/4″)"] },
              { specification: "Length of Gap", values: ["305 mm (12″)", "305 mm (12″)", "305 mm (12″)", "305 mm (12″)", "305 mm (12″)"] },
              { specification: "Spindle Nose Dia / Threads", values: ["76 mm × 6 TPI / 3″ × 6 TPI", "76 mm × 6 TPI / 3″ × 6 TPI", "76 mm × 6 TPI / 3″ × 6 TPI", "76 mm × 6 TPI / 3″ × 6 TPI", "76 mm × 6 TPI / 3″ × 6 TPI"] },
              { specification: "Spindle Bore", values: ["52 mm (2″)", "52 mm (2″)", "52 mm (2″)", "52 mm (2″)", "52 mm (2″)"] },
              { specification: "Taper of Center", values: ["MT-4", "MT-4", "MT-4", "MT-4", "MT-4"] },
              { specification: "Spindle Speeds No.", values: ["8", "8", "8", "8", "8"] },
              { specification: "Tail Stock Spindle Diameter", values: ["50 mm (2″)", "50 mm (2″)", "50 mm (2″)", "50 mm (2″)", "50 mm (2″)"] },
              { specification: "Tail Stock Travel", values: ["180 mm (7-1/2″)", "180 mm (7-1/2″)", "180 mm (7-1/2″)", "180 mm (7-1/2″)", "180 mm (7-1/2″)"] },
              { specification: "Threads — Metric (13 pitches)", values: ["1 to 6 Pitch", "1 to 6 Pitch", "1 to 6 Pitch", "1 to 6 Pitch", "1 to 6 Pitch"] },
              { specification: "Threads — Inch (19 TPI)", values: ["2 to 24 TPI", "2 to 24 TPI", "2 to 24 TPI", "2 to 24 TPI", "2 to 24 TPI"] },
              { specification: "Lead Screw Dia / Threads", values: ["38 mm × 4 TPI / 1-1/2″ × 4 TPI", "38 mm × 4 TPI / 1-1/2″ × 4 TPI", "38 mm × 4 TPI / 1-1/2″ × 4 TPI", "38 mm × 4 TPI / 1-1/2″ × 4 TPI", "38 mm × 4 TPI / 1-1/2″ × 4 TPI"] },
              { specification: "Motor Power (3-Ph, 50 Hz)", values: ["2 HP / 1440 RPM", "2 HP / 1440 RPM", "2 HP / 1440 RPM", "2 HP / 1440 RPM", "2 HP / 1440 RPM"] },
            ],
          },
        ],
        standardAccessories: [
          "Chuck Plate",
          "Face Plate",
          "Change Gear Set for Inch & mm",
          "Steady Rest",
          "Follow Rest",
          "Tool Post Key",
          "2 Nose Dead Centers",
          "1 Nose Center Adaptor",
          "Motor Pulley",
        ],
      },
    ],
  },
  {
    slug: "slotting-machines",
    name: "Slotting Machines",
    icon: "⚙️",
    image: "/images/slotting-machine.jpg",
    tagline: "Precision keyways, slots & internal profiles",
    description:
      "Akshar slotting machines use a reciprocating ram with a single-point tool to produce internal and external keyways, slots, splines, and contoured profiles that rotary cutters cannot reach. Heavily built cast iron construction ensures vibration-free operation and long service life.",
    color: "text-green-700",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    accentColor: "bg-green-700",
    keyHighlights: [
      "Robust cast iron column & base",
      "Variable stroke length adjustment",
      "Precision-ground table with T-slots",
      "Suitable for keyways, splines & profiles",
    ],
    series: [
      {
        id: "sm-series",
        name: "Slotting Machine",
        subtitle: "SM Series",
        image: "/images/slotting-machine.jpg",
        description:
          "Akshar slotting machines use a vertically reciprocating ram to produce internal keyways, slots, splines, and contoured profiles that a milling machine cannot reach. The 360° rotary table lets operators index the workpiece precisely, while the variable stroke mechanism allows fine adjustment without stopping the machine. Heavily ribbed cast iron construction absorbs cutting vibration and ensures long-term geometric accuracy.",
        models: ["SM-6", "SM-9", "SM-12"],
        specSections: [
          {
            heading: "Technical Specifications",
            rows: [
              { specification: "Maximum Stroke Length", values: ["150 mm (6″)", "225 mm (9″)", "305 mm (12″)"] },
              { specification: "Stroke Adjustment", values: ["20 – 150 mm", "25 – 225 mm", "25 – 305 mm"] },
              { specification: "Number of Strokes per Minute", values: ["22 – 95", "22 – 95", "18 – 80"] },
              { specification: "Table Diameter", values: ["350 mm (14″)", "450 mm (18″)", "600 mm (24″)"] },
              { specification: "Longitudinal Table Travel", values: ["200 mm (8″)", "300 mm (12″)", "400 mm (16″)"] },
              { specification: "Cross Table Travel", values: ["200 mm (8″)", "300 mm (12″)", "400 mm (16″)"] },
              { specification: "Rotary Table (360°)", values: ["Yes", "Yes", "Yes"] },
              { specification: "Ram Cross Section", values: ["60 × 70 mm", "75 × 90 mm", "100 × 115 mm"] },
              { specification: "Tool Holder Size", values: ["20 × 20 mm", "25 × 25 mm", "32 × 32 mm"] },
              { specification: "Distance from Table to Ram", values: ["0 – 250 mm", "0 – 350 mm", "0 – 450 mm"] },
              { specification: "Motor Power", values: ["1 H.P.", "2 H.P.", "3 H.P."] },
              { specification: "Weight (Approx)", values: ["350 Kg", "600 Kg", "950 Kg"] },
              { specification: "Floor Space (L × W)", values: ["1000 × 700 mm", "1300 × 900 mm", "1600 × 1100 mm"] },
            ],
          },
        ],
        standardAccessories: [
          "Slotting Tool Holder",
          "T-Bolts & Clamps Set",
          "Indexing Table",
          "Work Light",
        ],
        extraAccessories: [
          "Coolant Pump System",
          "Motorised Table Feed",
          "Digital Stroke Counter",
          "Dividing Head Attachment",
        ],
      },
    ],
  },
  {
    slug: "band-saw-machines",
    name: "Band Saw Machines",
    icon: "🪚",
    image: "/images/band-saw-machine.jpg",
    tagline: "Accurate metal cutting with continuous-loop blade technology",
    description:
      "Akshar horizontal band saw machines deliver clean, accurate cuts through solid bars, sections, and structural steel. Hydraulic blade feed control ensures constant cutting pressure for consistent results and extended blade life, while the coolant system keeps blade and workpiece cool during heavy cuts.",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    accentColor: "bg-amber-600",
    keyHighlights: [
      "Hydraulic auto-feed for consistent blade pressure",
      "Bi-metal blade as standard",
      "Manual & semi-automatic cutting modes",
      "Integrated coolant & chip tray system",
    ],
    series: [
      {
        id: "hbs-series",
        name: "Horizontal Band Saw",
        subtitle: "HBS Series",
        image: "/images/band-saw-machine.jpg",
        description:
          "Akshar horizontal band saw machines make fast, accurate cuts through solid rounds, flats, angles, tubes, and structural sections. A hydraulic blade-feed cylinder maintains constant, adjustable cutting pressure throughout the stroke — no stalling on hard spots and no blade overload on soft material. Variable blade speed suits everything from mild steel to stainless and aluminium. The integrated coolant pump and chip tray keep the blade cool and the workspace clean.",
        models: ["HBS-7×12", "HBS-9×16", "HBS-12×20"],
        specSections: [
          {
            heading: "Technical Specifications",
            rows: [
              { specification: "Cutting Capacity — Round (90°)", values: ["Ø 178 mm (7″)", "Ø 230 mm (9″)", "Ø 305 mm (12″)"] },
              { specification: "Cutting Capacity — Rectangle (90°)", values: ["178 × 305 mm", "230 × 405 mm", "305 × 510 mm"] },
              { specification: "Cutting Capacity — Round (45°)", values: ["Ø 125 mm", "Ø 165 mm", "Ø 215 mm"] },
              { specification: "Blade Size (L × W × T)", values: ["3505 × 27 × 0.9 mm", "4115 × 34 × 1.1 mm", "5380 × 41 × 1.3 mm"] },
              { specification: "Blade Speed (Variable)", values: ["20 – 90 m/min", "20 – 90 m/min", "18 – 80 m/min"] },
              { specification: "Blade Motor Power", values: ["1.5 H.P.", "2 H.P.", "3 H.P."] },
              { specification: "Hydraulic Feed", values: ["Yes", "Yes", "Yes"] },
              { specification: "Vice Opening", values: ["200 mm", "270 mm", "370 mm"] },
              { specification: "Coolant System", values: ["Yes", "Yes", "Yes"] },
              { specification: "Weight (Approx)", values: ["350 Kg", "520 Kg", "780 Kg"] },
              { specification: "Floor Space (L × W)", values: ["1400 × 750 mm", "1700 × 900 mm", "2200 × 1100 mm"] },
            ],
          },
        ],
        standardAccessories: [
          "Bi-Metal Blade (1 Pc)",
          "Coolant Pump & Tray",
          "Material Stop / Length Gauge",
          "Tool Kit",
        ],
        extraAccessories: [
          "Roller Feed Conveyor",
          "Auto-Shuttle Vice",
          "Blade Brush",
          "Chip Conveyor",
        ],
      },
    ],
  },
  {
    slug: "radial-drilling-machines",
    name: "Radial Drilling Machines",
    icon: "🔧",
    image: "/images/radial-drilling-machine.jpg",
    tagline: "Maximum reach, maximum flexibility for large-workpiece drilling",
    description:
      "Akshar radial drilling machines feature a rotating radial arm that slides along a vertical column, allowing the drill head to be positioned anywhere over a large workpiece without moving the work itself. Ideal for drilling multiple holes in large castings, fabrications, and structural components.",
    color: "text-cyan-700",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-200",
    accentColor: "bg-cyan-700",
    keyHighlights: [
      "Fully rotating & elevating radial arm",
      "All-gear headstock for precise speeds",
      "T-slotted base for versatile workholding",
      "Suitable for large castings & fabrications",
    ],
    series: [
      {
        id: "rdm-series",
        name: "Radial Drilling Machine",
        subtitle: "RDM Series",
        image: "/images/radial-drilling-machine.jpg",
        description:
          "Akshar radial drilling machines mount the drill head on a radial arm that both rotates around the column and slides along it vertically, bringing the spindle to any point above the worktable without moving the component. This is critical when drilling multiple holes in large castings, frames, or structural parts. The all-gear headstock delivers 8 or 12 pre-selected speeds, and the precision-lapped column and arm bearings keep positioning repeatable across thousands of cycles.",
        models: ["RDM-40", "RDM-50", "RDM-63"],
        specSections: [
          {
            heading: "Technical Specifications",
            rows: [
              { specification: "Capacity in Mild Steel", values: ["Ø 40 mm", "Ø 50 mm", "Ø 63 mm"] },
              { specification: "Arm Length (Column Centre to Spindle)", values: ["1000 mm", "1250 mm", "1600 mm"] },
              { specification: "Arm Vertical Travel", values: ["600 mm", "750 mm", "900 mm"] },
              { specification: "Spindle to Base Distance (Min/Max)", values: ["350 / 1050 mm", "400 / 1200 mm", "450 / 1400 mm"] },
              { specification: "Spindle Travel (Z-axis)", values: ["200 mm", "250 mm", "300 mm"] },
              { specification: "Spindle Taper", values: ["MT-4", "MT-5", "MT-5"] },
              { specification: "Spindle Speeds", values: ["8 speeds", "8 speeds", "12 speeds"] },
              { specification: "Speed Range", values: ["40 – 1400 RPM", "40 – 1200 RPM", "32 – 1000 RPM"] },
              { specification: "Column Diameter", values: ["160 mm", "190 mm", "230 mm"] },
              { specification: "Base Plate Size (L × W)", values: ["1000 × 500 mm", "1200 × 600 mm", "1500 × 750 mm"] },
              { specification: "Motor Power", values: ["2 H.P.", "3 H.P.", "5 H.P."] },
              { specification: "Weight (Approx)", values: ["650 Kg", "1000 Kg", "1600 Kg"] },
            ],
          },
        ],
        standardAccessories: [
          "Drill Chuck with Key (Ø 13 mm)",
          "MT-4 / MT-5 Sleeves (2 Nos.)",
          "T-Bolts & Clamping Set",
          "Tool Kit",
        ],
        extraAccessories: [
          "Tapping Attachment",
          "Coolant Pump System",
          "Digital Depth Gauge",
          "Magnetic Base Vice",
        ],
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
