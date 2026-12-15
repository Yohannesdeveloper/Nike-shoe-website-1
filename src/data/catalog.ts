export type ProductCategory =
  | "Running"
  | "Sneakers"
  | "Men"
  | "Women"
  | "Kids"
  | "Sports"
  | "Formal";

export interface Product {
  id: string;
  shoeNo: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  sizes: string[];
  description: string;
  createdAt: string;
}

export interface LabService {
  id: string;
  index: string;
  title: string;
  duration: string;
  price: number;
  location: string;
  summary: string;
  deliverables: string[];
}

export const ANATOMY_LAYERS = [
  {
    index: "01",
    name: "Engineered Fly-Mesh",
    metric: "38g UPPER",
    description:
      "Micro-perforated monofilament upper locks the midfoot down with zero-stretch zonal ribs while shedding heat at race pace."
  },
  {
    index: "02",
    name: "Spooned Carbon Plate",
    metric: "1.2mm CARBON",
    description:
      "Full-length aerospace-grade carbon-fiber propulsion plate stores flexion energy at mid-stance and snaps forward through toe-off."
  },
  {
    index: "03",
    name: "Dual-Density Zoom Foam",
    metric: "85% RETURN",
    description:
      "Supercritical nitrogen-infused midsole delivers explosive rebound with ultra-light impact attenuation over 42.2 km."
  },
  {
    index: "04",
    name: "High-Abrasion Waffle",
    metric: "2.1mm GRIP",
    description:
      "Segmented micro-waffle rubber geometry bites wet asphalt on tight hairpins without adding dead weight."
  }
];

export const LAB_SERVICES: LabService[] = [
  {
    id: "gait-scan",
    index: "01",
    title: "3D Biomechanical Gait Lab",
    duration: "45 MIN",
    price: 120,
    location: "NYC • London • Tokyo",
    summary:
      "High-speed 240fps motion capture and force-plate pressure mapping to pinpoint pronation, ground-contact time, and stride asymmetry.",
    deliverables: [
      "240fps dual-angle stride breakdown",
      "Foot-strike pressure heatmap",
      "Custom insole & drop recommendation"
    ]
  },
  {
    id: "carbon-tuning",
    index: "02",
    title: "Custom Carbon Plate Tuning",
    duration: "60 MIN",
    price: 190,
    location: "NYC SoHo • Tokyo Harajuku",
    summary:
      "Pair your race-day chassis with a stiffness-matched carbon plate calibrated to your cadence and body mass.",
    deliverables: [
      "3 plate stiffness profiles tested",
      "Vo2 & energy-return telemetry",
      "Laser-etched serial chassis"
    ]
  },
  {
    id: "resole-refresh",
    index: "03",
    title: "48-Hour Resole & Refresh",
    duration: "48 HRS",
    price: 65,
    location: "All Flagship Labs",
    summary:
      "Extend the race life of your chassis with fresh high-abrasion waffle rubber pods, ultrasonic upper cleaning, and plate inspection.",
    deliverables: [
      "Outsole pod replacement",
      "Carbon delamination scan",
      "Fresh monofilament laces"
    ]
  },
  {
    id: "track-trials",
    index: "04",
    title: "Private Track Pacing Session",
    duration: "75 MIN",
    price: 150,
    location: "Flagship Track Partners",
    summary:
      "Test prototypes on the track with a certified run-lab coach, live lactate threshold pacing, and split-by-split telemetry.",
    deliverables: [
      "Full prototype size run access",
      "Split & cadence telemetry report",
      "1-on-1 race strategy plan"
    ]
  }
];
