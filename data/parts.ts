export type PartStatus = "Ready Stock" | "Pre Order";

export type Part = {
  name: string;
  category: string;
  compatibleModels: string[];
  status: PartStatus;
  description: string;
};

export const partCategories = [
  {
    name: "Engine Parts",
    description: "Komponen mesin untuk perawatan dan perbaikan forklift diesel HELI.",
  },
  {
    name: "Transmission Parts",
    description: "Seal kit, clutch, dan komponen transmisi untuk operasional yang halus.",
  },
  {
    name: "Hydraulic Parts",
    description: "Pompa, hose, cylinder seal, dan part hydraulic untuk sistem angkat.",
  },
  {
    name: "Brake System",
    description: "Master cylinder, brake shoe, wheel cylinder, dan komponen pengereman.",
  },
  {
    name: "Electrical Parts",
    description: "Starter, alternator, switch, sensor, dan komponen elektrik forklift HELI.",
  },
  {
    name: "Filter & Lubrication",
    description: "Oil filter, air filter, fuel filter, dan kebutuhan perawatan rutin.",
  },
  {
    name: "Mast & Chain Parts",
    description: "Chain, roller, bearing, dan part mast untuk stabilitas lifting.",
  },
  {
    name: "Tire & Wheel Parts",
    description: "Ban, rim, wheel hub, dan komponen roda untuk berbagai area kerja.",
  },
];

export const parts: Part[] = [
  {
    name: "Oil Filter HELI",
    category: "Filter & Lubrication",
    compatibleModels: ["CPCD30", "CPCD35", "CPCD50"],
    status: "Ready Stock",
    description: "Filter oli untuk maintenance berkala forklift diesel HELI.",
  },
  {
    name: "Air Filter HELI",
    category: "Filter & Lubrication",
    compatibleModels: ["CPCD25", "CPCD30", "CPCD35"],
    status: "Ready Stock",
    description: "Air cleaner element untuk menjaga performa pembakaran mesin.",
  },
  {
    name: "Hydraulic Pump",
    category: "Hydraulic Parts",
    compatibleModels: ["CPCD30", "CPCD50"],
    status: "Pre Order",
    description: "Pompa hydraulic untuk sistem lifting dan handling material.",
  },
  {
    name: "Brake Master Cylinder",
    category: "Brake System",
    compatibleModels: ["CPCD30", "CPD25"],
    status: "Ready Stock",
    description: "Master rem untuk menjaga respons pengereman tetap konsisten.",
  },
  {
    name: "Forklift Chain",
    category: "Mast & Chain Parts",
    compatibleModels: ["CPCD25", "CPCD30", "CPCD50"],
    status: "Pre Order",
    description: "Lift chain untuk kebutuhan penggantian pada sistem mast forklift.",
  },
  {
    name: "Transmission Seal Kit",
    category: "Transmission Parts",
    compatibleModels: ["CPCD30", "CPCD35"],
    status: "Ready Stock",
    description: "Seal kit transmisi untuk perbaikan kebocoran dan overhaul ringan.",
  },
  {
    name: "Starter Motor",
    category: "Electrical Parts",
    compatibleModels: ["CPCD30", "CPCD50"],
    status: "Ready Stock",
    description: "Motor starter untuk unit HELI diesel dengan duty cycle operasional harian.",
  },
  {
    name: "Radiator Hose",
    category: "Engine Parts",
    compatibleModels: ["CPCD25", "CPCD30", "CPCD50"],
    status: "Ready Stock",
    description: "Selang radiator untuk menjaga sistem pendinginan mesin tetap aman.",
  },
];
