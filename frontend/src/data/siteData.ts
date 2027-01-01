import type {
  CatalogueItem,
  GalleryItem,
  InfrastructureItem,
  MachineryItem,
  PackagingSolutionItem,
  VideoItem,
} from '../types';

export const COMPANY_INFO = {
  name: 'Om Thermoformer',
  initials: 'OT',
  tagline: 'Machines & Cutting Dies',
  announcement:
    'Roller Die Cutting Machines & Custom Cutting Dies — Samaypur Colony, Faridabad (Open 24/7)',
  contactPerson: 'Vishwajeet Singh',
  phoneDisplay: '+91 9971990101',
  phoneHref: 'tel:9971990101',
  directCallDisplay: '9971990101',
  directCallHref: 'tel:9971990101',
  secondaryPhoneDisplay: '8328319378',
  secondaryPhoneHref: 'tel:8328319378',
  whatsappNumber: '919971990101',
  whatsappHref: 'https://wa.me/919971990101',
  email: 'omthermoformers2017@gmail.com',
  emailHref: 'mailto:omthermoformers2017@gmail.com',
  gstin: '06OLPPS8333N1ZU',
  businessHours: 'Open 24 Hours / 7 Days',
  address:
    'Plot No. 123, Samaypur Colony, Near Samaypur Road, Landmark: Pawan Hospital, Faridabad, District: Faridabad, Haryana, India - 121004',
  footerSummary:
    'Industrial manufacturer of roller die cutting machines, thermoforming machinery, and custom cutting dies based in Faridabad, Haryana.',
  copyright: '© 2026 Om Thermoformer. All rights reserved.',
};

export const IMAGES = {
  heroPlant: '/assets/images/hero_plant.jpg',
  aboutOverview: '/assets/images/about_overview_facility.jpg',
  machRollerCutting: '/assets/images/Blister roller cutting machine.jpeg',
  machCuttingDies: '/assets/images/Blister forming die and mold.jpeg',
  machHydraulicCutting: '/assets/images/Hydraulic blister cutting machine 50 ton.jpeg',
  machBlisterSealing: '/assets/images/Blister sealing machine ss body.jpeg',
  machVacuumForming: '/assets/images/Semi automatic vacuum forming machine and skin packing machine.jpeg',
  machBlisterForming: '/assets/images/WhatsApp Image 2026-12-28 at 6.46.00 PM (1).jpeg',
  machThermoforming: '/assets/images/WhatsApp Image 2026-12-28 at 6.46.01 PM.jpeg',
  // Additional verified original photographs
  origHydraulicSide: '/assets/images/WhatsApp Image 2026-12-28 at 6.45.52 PM.jpeg',
  origSealingSide: '/assets/images/WhatsApp Image 2026-12-28 at 6.45.53 PM.jpeg',
  origVacuumAngle: '/assets/images/WhatsApp Image 2026-12-28 at 6.45.50 PM.jpeg',
  origDiesSet2: '/assets/images/Blister forming die and  3.jpeg',
  origDieTwin: '/assets/images/WhatsApp Image 2026-12-28 at 6.45.59 PM.jpeg',
  origDieSixCavity: '/assets/images/WhatsApp Image 2026-12-28 at 6.45.59 PM (1).jpeg',
  origDieTwelveCavity: '/assets/images/WhatsApp Image 2026-12-28 at 6.46.00 PM.jpeg',
  origDieFourSet: '/assets/images/WhatsApp Image 2026-12-28 at 6.46.00 PM (2).jpeg',
  origPressLabeled: '/assets/images/WhatsApp Image 2026-12-28 at 6.46.01 PM (2).jpeg',
  origPressFront: '/assets/images/WhatsApp Image 2026-12-28 at 6.46.01 PM (1).jpeg',
  origWaterChiller: '/assets/images/Water chillar 2 ton.jpeg',
  prodBlister:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.45_PM__2__1287ef93.jpeg',
  prodPvcTrays:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.46_PM__2__d8ec4a39.jpeg',
  prodPetTrays:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.45_PM__1__1f58af03.jpeg',
  prodFoodTrays: '/assets/images/prod_food_trays.jpg',
  prodPharmaBlister: '/assets/images/prod_pharma_blister.jpg',
  prodEsdTrays: '/assets/images/prod_esd_trays.jpg',
  prodClamshellPack: '/assets/images/prod_clamshell_pack.jpg',
  prodIndustrial:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.46_PM_65ad4f15.jpeg',
  prodCustom:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.45_PM_32683f23.jpeg',
  matPvc: '/assets/images/mat_pvc.jpg',
  matPet: '/assets/images/mat_pet.jpg',
  matApet: '/assets/images/mat_apet.jpg',
  matHips: '/assets/images/mat_hips.jpg',
  infraMachinery: '/assets/images/mach_thermoforming.jpg',
  infraProduction: '/assets/images/infra_production_line.jpg',
  infraQuality: '/assets/images/infra_quality.jpg',
  infraHandling: '/assets/images/mat_pvc.jpg',
  // Actual OM THERMOFORMER product photographs
  realAssortmentTrays:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.47_PM_47182b6d.jpeg',
  realRoundCavityTray:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.46_PM__2__d8ec4a39.jpeg',
  realHardwareRodTray:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.46_PM__1__c2230631.jpeg',
  realWhiteHipsTray:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.46_PM_65ad4f15.jpeg',
  realToolBlisterCover:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.45_PM__2__1287ef93.jpeg',
  realDeepBoxBlister:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.45_PM__1__1f58af03.jpeg',
  realKitInsertTray:
    '/assets/aistudio/WhatsApp_Image_2026-12-21_at_11.55.45_PM_32683f23.jpeg',
};

export const RESPONSIVE_IMAGE_VARIANTS = {
  heroPlant: {
    webpSrcSet:
      '/assets/images/hero_plant-480.webp 480w, /assets/images/hero_plant-800.webp 800w, /assets/images/hero_plant.webp 1376w',
    sizes: '(max-width: 640px) calc(100vw - 32px), (max-width: 1280px) calc(100vw - 48px), 1232px',
    width: 1376,
    height: 768,
  },
  aboutOverview: {
    webpSrcSet:
      '/assets/images/about_overview_facility-480.webp 480w, /assets/images/about_overview_facility-800.webp 800w, /assets/images/about_overview_facility.webp 1376w',
    sizes: '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), 616px',
    width: 1376,
    height: 768,
  },
} as const;

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  // Packaging Products (11 — every item has its own unique image)
  {
    id: 'blister-packaging',
    name: 'Blister Packaging',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Clear contoured blister covers and shells for hand tools, hardware, and retail display.',
    fullDesc:
      'Clear deep-drawn thermoformed blister covers and contoured shells shaped to securely hold curved tools, sprayer handles, hardware fittings, and retail consumer items. Technical Specifications Available on Request.',
    image: IMAGES.realToolBlisterCover,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Blister Packaging',
  },
  {
    id: 'pvc-trays',
    name: 'PVC Multi-Cavity Trays',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'High-density round-pocket and shaped rigid PVC trays for component holding and handling.',
    fullDesc:
      'Rigid thermoformed PVC multi-cavity trays including round-cell grid trays and twin-row contoured cavities designed for structured component holding, assembly feeding, and transit protection. Technical Specifications Available on Request.',
    image: IMAGES.realRoundCavityTray,
    enquiryCategory: 'packaging',
    enquiryLabel: 'PVC Multi-Cavity Trays',
  },
  {
    id: 'pet-trays',
    name: 'Deep-Drawn PET Blister Domes',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Tall rigid transparent PET/PVC blister domes with flanged edges for protective enclosures.',
    fullDesc:
      'Deep-drawn clear rectangular blister domes and enclosures formed with crisp structural walls and flat sealing flanges for retail display and hardware protection. Technical Specifications Available on Request.',
    image: IMAGES.realDeepBoxBlister,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Deep-Drawn PET Blister Domes',
  },
  {
    id: 'hardware-rod-blister-trays',
    name: 'Hardware & Rod Blister Insert Trays',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Precision-formed clear blister inserts holding metal shafts, cylindrical rods, and tools.',
    fullDesc:
      'Custom-cavity transparent PVC/PET insert trays engineered to lock cylindrical metal rods, shafts, pins, and precision hardware items firmly inside individual pockets. Technical Specifications Available on Request.',
    image: IMAGES.realHardwareRodTray,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Hardware & Rod Blister Insert Trays',
  },
  {
    id: 'multi-cavity-strip-blisters',
    name: 'Multi-Cavity Trays & Long Strip Blisters',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Clear assortment trays and long slim hanging blister sleeves for narrow parts and kits.',
    fullDesc:
      'Assorted clear multi-cavity component trays paired with slim full-length hanging blister sleeves built for long tools, strips, rods, and retail hardware packs. Technical Specifications Available on Request.',
    image: IMAGES.realAssortmentTrays,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Multi-Cavity Trays & Long Strip Blisters',
  },
  {
    id: 'industrial-packaging',
    name: 'White HIPS Industrial Component Trays',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Deep-drawn rigid white HIPS multi-cavity trays for organized industrial stacking & transit.',
    fullDesc:
      'Heavy-duty white HIPS vacuum-formed multi-cavity trays designed for organized storage, safe stacking, and damage-free transport of automotive, electrical, and machined parts. Technical Specifications Available on Request.',
    image: IMAGES.realWhiteHipsTray,
    enquiryCategory: 'packaging',
    enquiryLabel: 'White HIPS Industrial Component Trays',
  },
  {
    id: 'custom-thermoformed-products',
    name: 'Custom Multi-Pocket Kit Insert Trays',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Complex bespoke clear insert trays holding mixed tools, rings, and shafts in one kit.',
    fullDesc:
      'Custom-designed multi-pocket PVC/PET kit insert trays formed directly from your product samples or drawings to organize mixed tools, circular parts, and shafts securely. Technical Specifications Available on Request.',
    image: IMAGES.realKitInsertTray,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Custom Multi-Pocket Kit Insert Trays',
  },
  {
    id: 'food-packaging-trays',
    name: 'Food Packaging Trays',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Hygienic compartment trays and hinged food containers for bakery and fresh produce.',
    fullDesc:
      'Hygienic food-contact compartment trays and hinged containers formed for bakery, confectionery, and fresh food distribution. Technical Specifications Available on Request.',
    image: IMAGES.prodFoodTrays,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Food Packaging Trays',
  },
  {
    id: 'pharma-blister-trays',
    name: 'Pharmaceutical Blister & Ampoule Trays',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Crystal-clear rigid PVC cavity trays for vials, ampoules, syringes, and medical kits.',
    fullDesc:
      'Precision-molded transparent rigid PVC and PET pharmaceutical insert trays engineered to hold glass vials, ampoules, syringes, and blister strips cleanly inside secondary cartons. Technical Specifications Available on Request.',
    image: IMAGES.prodPharmaBlister,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Pharmaceutical Blister & Ampoule Trays',
  },
  {
    id: 'esd-anti-static-trays',
    name: 'ESD Anti-Static Electronics Trays',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Matte black conductive anti-static vacuum-formed trays for PCBs and electronic parts.',
    fullDesc:
      'Rigid matte black conductive ESD thermoformed component trays with precision pocket ribs built for static-safe assembly handling, stacking, and transit of PCBs, connectors, and modules. Technical Specifications Available on Request.',
    image: IMAGES.prodEsdTrays,
    enquiryCategory: 'packaging',
    enquiryLabel: 'ESD Anti-Static Electronics Trays',
  },
  {
    id: 'retail-clamshell-packs',
    name: 'Retail Hinged Clamshell Packs',
    category: 'packaging',
    categoryLabel: 'Packaging Products',
    shortDesc: 'Clear snap-lock hinged APET clamshell boxes with euro-slot tabs for retail display.',
    fullDesc:
      'High-clarity thermoformed hinged APET clamshell blister boxes featuring snap-fit locks, reinforced flanges, and hanging euro-slots for tamper-evident FMCG and hardware retail display. Technical Specifications Available on Request.',
    image: IMAGES.prodClamshellPack,
    enquiryCategory: 'packaging',
    enquiryLabel: 'Retail Hinged Clamshell Packs',
  },
  // Thermoforming & Blister Manufacturing Machinery (8 — every item has its own unique image)
  {
    id: 'cutting-dies',
    name: 'CUTTING DIES',
    category: 'dies',
    categoryLabel: 'Cutting Dies & Molds',
    shortDesc: 'Custom cutting dies manufactured by Om Thermoformer for accurate trimming.',
    fullDesc:
      'Custom cutting dies and aluminum forming molds manufactured by Om Thermoformer for accurate trimming and die-cutting requirements. Technical Specifications Available on Request.',
    image: IMAGES.machCuttingDies,
    enquiryCategory: 'custom-dies',
    enquiryLabel: 'CUTTING DIES',
  },
  {
    id: 'blister-forming-dies-molds-set',
    name: 'Blister Forming Dies & Molds Set',
    category: 'dies',
    categoryLabel: 'Cutting Dies & Molds',
    shortDesc: 'Deep-cavity and multi-cell aluminum blister forming molds and dies.',
    fullDesc:
      'Custom-machined aluminum blister forming dies and multi-cell cavity molds engineered for deep-draw enclosures, industrial trays, and retail blisters. Technical Specifications Available on Request.',
    image: IMAGES.origDiesSet2,
    enquiryCategory: 'custom-dies',
    enquiryLabel: 'Blister Forming Dies & Molds Set',
  },
  {
    id: 'twin-cavity-aluminum-blister-die',
    name: 'Twin-Cavity Aluminum Blister Die',
    category: 'dies',
    categoryLabel: 'Cutting Dies & Molds',
    shortDesc: 'Twin-cavity contoured aluminum blister mold for hardware and tool packaging.',
    fullDesc:
      'Precision CNC-machined twin-cavity aluminum forming die designed for contoured tool and hardware blister packaging. Technical Specifications Available on Request.',
    image: IMAGES.origDieTwin,
    enquiryCategory: 'custom-dies',
    enquiryLabel: 'Twin-Cavity Aluminum Blister Die',
  },
  {
    id: 'six-cavity-aluminum-blister-mold',
    name: '6-Cavity Aluminum Blister Mold',
    category: 'dies',
    categoryLabel: 'Cutting Dies & Molds',
    shortDesc: '6-cavity aluminum blister forming mold for uniform multi-piece production.',
    fullDesc:
      'Durable 6-cavity aluminum blister forming mold engineered with vacuum vents for crisp, uniform cavity forming across multi-unit packs. Technical Specifications Available on Request.',
    image: IMAGES.origDieSixCavity,
    enquiryCategory: 'custom-dies',
    enquiryLabel: '6-Cavity Aluminum Blister Mold',
  },
  {
    id: 'twelve-cavity-aluminum-blister-mold',
    name: '12-Cavity Aluminum Blister Mold',
    category: 'dies',
    categoryLabel: 'Cutting Dies & Molds',
    shortDesc: '12-cavity linear blister mold for slim consumer and brush blister packs.',
    fullDesc:
      'High-output 12-cavity aluminum blister forming mold designed for slim consumer retail packs, brushes, and narrow elongated items. Technical Specifications Available on Request.',
    image: IMAGES.origDieTwelveCavity,
    enquiryCategory: 'custom-dies',
    enquiryLabel: '12-Cavity Aluminum Blister Mold',
  },
  {
    id: 'custom-multi-cavity-blister-molds',
    name: 'Custom Multi-Cavity Blister Forming Molds',
    category: 'dies',
    categoryLabel: 'Cutting Dies & Molds',
    shortDesc: 'Assorted custom multi-cavity aluminum molds built to exact product geometry.',
    fullDesc:
      'Custom-engineered multi-cavity aluminum forming molds tailored to specific hardware, battery, strip, and retail blister cavity dimensions. Technical Specifications Available on Request.',
    image: IMAGES.origDieFourSet,
    enquiryCategory: 'custom-dies',
    enquiryLabel: 'Custom Multi-Cavity Blister Forming Molds',
  },
];

export const FEATURED_HOME_MACHINERY = [
  {
    id: 'vacuum-forming-machine',
    badge: 'Forming Equipment',
    title: 'Vacuum Forming Machine',
    description:
      'Built for shaping thermoplastic sheets into deep-draw white HIPS trays, clear domes, and industrial enclosures.',
    image: IMAGES.machVacuumForming,
  },
  {
    id: 'blister-forming-machine',
    badge: 'Blister Equipment',
    title: 'Blister Forming Machine',
    description:
      'Dedicated blister forming system for clear rod insert trays, long strip blister sleeves, and retail contoured covers.',
    image: IMAGES.machBlisterForming,
  },
  {
    id: 'thermoforming-machine',
    badge: 'Forming Equipment',
    title: 'Thermoforming Machine',
    description:
      'Continuous roll-fed forming equipment for consistent high-volume multi-cavity tray and packaging production.',
    image: IMAGES.machThermoforming,
  },
  {
    id: 'hydraulic-cutting-machine',
    badge: 'Cutting Equipment',
    title: 'Hydraulic Cutting Machine',
    description:
      'Rigid hydraulic beam press engineered for clean die-cutting of formed blisters and trays.',
    image: IMAGES.machHydraulicCutting,
  },
  {
    id: 'roller-die-cutter-and-machine',
    badge: 'Machines',
    title: 'ROLLER DIE CUTTER & MACHINE',
    description:
      'Roller die cutter and machine manufactured by Om Thermoformer for clean die-cutting operations.',
    image: IMAGES.machRollerCutting,
  },
  {
    id: 'cutting-dies',
    badge: 'Cutting Dies',
    title: 'CUTTING DIES',
    description:
      'Custom cutting dies manufactured by Om Thermoformer.',
    image: IMAGES.machCuttingDies,
  },
];

export const FEATURED_HOME_PACKAGING = [
  {
    id: 'multi-cavity-strip-blisters',
    title: 'Multi-Cavity Trays & Strip Blisters',
    description: 'Actual sample range of clear assortment trays and slim hanging blister sleeves for hardware.',
    image: IMAGES.realAssortmentTrays,
  },
  {
    id: 'industrial-packaging',
    title: 'White HIPS Component Trays',
    description: 'Deep-drawn rigid white HIPS multi-cavity trays for organized stacking and safe industrial transit.',
    image: IMAGES.realWhiteHipsTray,
  },
  {
    id: 'hardware-rod-blister-trays',
    title: 'Hardware & Rod Blister Trays',
    description: 'Precision clear blister inserts engineered to hold metal rods, shafts, and cylindrical parts.',
    image: IMAGES.realHardwareRodTray,
  },
  {
    id: 'custom-thermoformed-products',
    title: 'Custom Kit Insert Trays',
    description: 'Multi-pocket PVC/PET insert trays shaped to organize mixed tools and components inside one pack.',
    image: IMAGES.realKitInsertTray,
  },
  {
    id: 'food-packaging-trays',
    title: 'Food Packaging Trays',
    description: 'Hygienic compartment trays and hinged containers formed for bakery and fresh food lines.',
    image: IMAGES.prodFoodTrays,
  },
  {
    id: 'pharma-blister-trays',
    title: 'Pharma Blister & Ampoule Trays',
    description: 'Clear rigid PVC insert trays shaped for vials, ampoules, syringes, and medical packs.',
    image: IMAGES.prodPharmaBlister,
  },
  {
    id: 'esd-anti-static-trays',
    title: 'ESD Anti-Static Trays',
    description: 'Conductive matte black vacuum-formed trays for safe handling of PCBs and electronics.',
    image: IMAGES.prodEsdTrays,
  },
  {
    id: 'retail-clamshell-packs',
    title: 'Retail Hinged Clamshells',
    description: 'Crystal-clear snap-lock APET clamshell boxes with hanging euro-slots for display.',
    image: IMAGES.prodClamshellPack,
  },
];

export const MACHINERY_ITEMS: MachineryItem[] = [
  {
    id: 'vacuum-forming-machine',
    badge: '01 · Deep-Draw Forming',
    title: 'Vacuum Forming Machine',
    description:
      'Designed for heating and vacuum-forming rigid PVC, PET, and HIPS sheets into deep-drawn white HIPS component trays, tall clear box blister domes, contoured tool covers, and protective industrial housings. Technical Specifications Available on Request.',
    image: IMAGES.machVacuumForming,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
  {
    id: 'blister-forming-machine',
    badge: '02 · Blister Production',
    title: 'Blister Forming Machine',
    description:
      'Dedicated blister forming system built to manufacture clear hardware & rod insert trays, long narrow hanging strip blisters, contoured tool shells, and retail display blisters. Technical Specifications Available on Request.',
    image: IMAGES.machBlisterForming,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
  {
    id: 'thermoforming-machine',
    badge: '03 · Continuous Production',
    title: 'Thermoforming Machine',
    description:
      'Built for continuous roll-fed forming across PVC, PET, APET, and HIPS films—ideal for round-pocket grid trays, multi-cavity assortment trays, kit inserts, and food packaging containers. Technical Specifications Available on Request.',
    image: IMAGES.machThermoforming,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
  {
    id: 'hydraulic-cutting-machine',
    badge: '04 · Precision Trimming',
    title: 'Hydraulic Cutting Machine',
    description:
      'Rigid hydraulic beam press engineered to deliver uniform cutting pressure across steel-rule dies—producing clean, burr-free edges on deep-drawn blister domes, multi-pocket kit trays, and white HIPS trays. Technical Specifications Available on Request.',
    image: IMAGES.machHydraulicCutting,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
  {
    id: 'roller-die-cutter-and-machine',
    badge: '05 · Machines',
    title: 'ROLLER DIE CUTTER & MACHINE',
    description:
      'Roller die cutter and machine manufactured by Om Thermoformer. Technical Specifications Available on Request.',
    image: IMAGES.machRollerCutting,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
  {
    id: 'blister-heat-sealing-machine',
    badge: '06 · Blister Sealing',
    title: 'Blister Heat Sealing Machine',
    description:
      'Rotary pneumatic heat sealing press engineered to seal clear PVC and PET blister shells securely onto printed backing cards with consistent temperature and pressure control. Technical Specifications Available on Request.',
    image: IMAGES.machBlisterSealing,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
  {
    id: 'pneumatic-press-machine',
    badge: '07 · Pneumatic Press',
    title: 'Pneumatic Press Machine',
    description:
      'Industrial Om Thermoformer pneumatic blister sealing and cutting press with digital timer, temperature control, and sliding feed table. Technical Specifications Available on Request.',
    image: IMAGES.origPressLabeled,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
  {
    id: 'water-chiller-2-ton',
    badge: '08 · Cooling Equipment',
    title: 'Water Chiller (2 Ton)',
    description:
      '2-ton industrial water chiller unit designed to support consistent mold and platen cooling on thermoforming and sealing lines. Technical Specifications Available on Request.',
    image: IMAGES.origWaterChiller,
    ctaLabel: 'Request Machine Enquiry',
    enquiryCategory: 'machinery',
  },
];

export interface DieCategoryItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  image: string;
}

export const DIE_CATEGORIES: DieCategoryItem[] = [
  {
    id: 'cutting-dies',
    name: 'CUTTING DIES',
    badge: 'Custom Die Manufacturing',
    description:
      'Custom cutting dies manufactured by Om Thermoformer according to customer requirements. Details available on request.',
    image: IMAGES.machCuttingDies,
  },
];

export const PACKAGING_SOLUTIONS: PackagingSolutionItem[] = [
  {
    id: 'blister-packaging',
    badge: '01 · Retail & Hardware Blisters',
    title: 'Contoured Blister Packaging',
    description:
      'Clear contoured tool blisters, deep-drawn rectangular blister domes, and slim hanging strip blisters formed from PVC, PET, and APET for tamper-evident retail presentation.',
    image: IMAGES.realToolBlisterCover,
  },
  {
    id: 'industrial-packaging',
    badge: '02 · Automotive & Component Handling',
    title: 'Industrial Multi-Cavity Trays',
    description:
      'Stackable white HIPS deep-drawn trays and clear multi-cavity PVC inserts engineered to protect precision metal rods, machined parts, and hardware fittings in transit.',
    image: IMAGES.realWhiteHipsTray,
  },
  {
    id: 'custom-packaging',
    badge: '03 · Bespoke Kit Inserts',
    title: 'Custom Multi-Pocket Packaging',
    description:
      'Complex custom-geometry insert trays, tailored pocket depths, and dedicated cutting dies developed directly from your product samples or technical drawings.',
    image: IMAGES.realKitInsertTray,
  },
  {
    id: 'food-packaging',
    badge: '04 · Food & Confectionery',
    title: 'Food Packaging',
    description:
      'Clean, rigid PET and APET compartment trays, bakery boxes, and hinged containers engineered for safe food handling and display.',
    image: IMAGES.prodFoodTrays,
  },
  {
    id: 'pharma-packaging',
    badge: '05 · Pharmaceutical & Medical',
    title: 'Pharmaceutical Blister Packaging',
    description:
      'Crystal-clear rigid PVC and PET cavity trays formed to cradle ampoules, vials, syringes, and medical kits securely inside cartons.',
    image: IMAGES.prodPharmaBlister,
  },
  {
    id: 'esd-electronics-packaging',
    badge: '06 · Electronics & ESD Protection',
    title: 'ESD Anti-Static Component Trays',
    description:
      'Matte black conductive vacuum-formed trays providing static-safe organization, stacking strength, and vibration protection for PCBs and electronic assemblies.',
    image: IMAGES.prodEsdTrays,
  },
  {
    id: 'retail-clamshells',
    badge: '07 · FMCG & Display Packaging',
    title: 'Retail Hinged Clamshell Packs',
    description:
      'Transparent snap-lock APET clamshells with euro-slot hanging tabs engineered for shelf visibility, fast packing, and secure retail closure.',
    image: IMAGES.prodClamshellPack,
  },
];

export const INFRASTRUCTURE_ITEMS: InfrastructureItem[] = [
  {
    id: 'machinery-area',
    title: 'Machinery Area',
    description:
      'Dedicated bay housing vacuum forming machines, hydraulic cutting presses, and forming stations with clear operator aisles.',
    image: IMAGES.infraMachinery,
  },
  {
    id: 'production-area',
    title: 'Production Area',
    description:
      'Organized thermoforming production floor supporting continuous tray forming, trimming, and stacking workflows.',
    image: IMAGES.infraProduction,
  },
  {
    id: 'manufacturing-equipment',
    title: 'Manufacturing Equipment',
    description:
      'Precision forming, holding, and steel-rule die cutting equipment maintained for repeatable part dimensions.',
    image: IMAGES.machRollerCutting,
  },
  {
    id: 'quality-inspection',
    title: 'Quality Inspection',
    description:
      'Inspection stations equipped for checking sheet gauge, cavity clarity, trim edges, and part fitment prior to dispatch.',
    image: IMAGES.infraQuality,
  },
  {
    id: 'material-handling',
    title: 'Material Handling',
    description:
      'Dedicated storage and palletized handling zone for PVC, PET, APET, and HIPS sheet rolls and finished packaging cartons.',
    image: IMAGES.infraHandling,
    wide: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-factory-hero',
    title: 'Om Thermoformer Manufacturing Floor',
    shortTitle: 'Manufacturing Floor',
    category: 'machinery',
    categoryLabel: 'Factory & Facility',
    shortLabel: 'Factory View',
    image: IMAGES.heroPlant,
  },
  {
    id: 'gal-about-facility',
    title: 'Production & Assembly Bay Overview',
    shortTitle: 'Assembly Bay Overview',
    category: 'reference',
    categoryLabel: 'Factory & Facility',
    shortLabel: 'Facility',
    image: IMAGES.aboutOverview,
  },
  {
    id: 'gal-infra-production',
    title: 'Thermoforming Production Line Floor',
    shortTitle: 'Production Line Floor',
    category: 'reference',
    categoryLabel: 'Factory & Facility',
    shortLabel: 'Facility',
    image: IMAGES.infraProduction,
  },
  {
    id: 'gal-quality-inspection',
    title: 'Quality Inspection Station',
    shortTitle: 'Quality Inspection Station',
    category: 'reference',
    categoryLabel: 'Industrial Reference Images',
    shortLabel: 'Quality Check',
    image: IMAGES.infraQuality,
  },
  {
    id: 'gal-workshop-hydraulic',
    title: '50-Ton Hydraulic Press Workshop Setup',
    shortTitle: 'Hydraulic Workshop View',
    category: 'machinery',
    categoryLabel: 'Workshop Floor',
    shortLabel: 'Workshop',
    image: IMAGES.origHydraulicSide,
  },
  {
    id: 'gal-workshop-sealing',
    title: 'SS Body Sealing Unit Workshop View',
    shortTitle: 'SS Sealing Workshop',
    category: 'machinery',
    categoryLabel: 'Workshop Floor',
    shortLabel: 'Workshop',
    image: IMAGES.origSealingSide,
  },
  {
    id: 'gal-workshop-vacuum',
    title: 'Vacuum Forming Station Workshop View',
    shortTitle: 'Vacuum Workshop View',
    category: 'machinery',
    categoryLabel: 'Workshop Floor',
    shortLabel: 'Workshop',
    image: IMAGES.origVacuumAngle,
  },
  {
    id: 'gal-workshop-press',
    title: 'Pneumatic Press Assembly Floor',
    shortTitle: 'Press Assembly Floor',
    category: 'machinery',
    categoryLabel: 'Workshop Floor',
    shortLabel: 'Workshop',
    image: IMAGES.origPressFront,
  },
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 'vid-vacuum-forming-cycle',
    title: 'Automatic Vacuum Forming Machine Video',
    group: 'machinery',
    categoryLabel: 'Original Machine Video',
    shortLabel: 'Original Video',
    duration: 'MP4',
    summary:
      'Original video recording of the Automatic Vacuum Forming Machine in operation at Om Thermoformer.',
    poster: IMAGES.machVacuumForming,
    videoUrl: '/assets/images/Automatic vaccum forming machine video.mp4',
  },
  {
    id: 'vid-hydraulic-beam-press',
    title: 'Hydraulic Blister Cutting Machine Video',
    group: 'machinery',
    categoryLabel: 'Original Machine Video',
    shortLabel: 'Original Video',
    duration: 'MP4',
    summary:
      'Original video recording of the Hydraulic Blister Cutting Machine in operation at Om Thermoformer.',
    poster: IMAGES.machHydraulicCutting,
    videoUrl: '/assets/images/Hydraulic blister cutting machine video.mp4',
  },
  {
    id: 'vid-om-facility-showcase',
    title: 'Om Thermoformer Machinery Video',
    group: 'process',
    categoryLabel: 'Original Facility Video',
    shortLabel: 'Original Video',
    duration: 'MP4',
    summary:
      'Original machinery demonstration video from Om Thermoformer.',
    poster: IMAGES.machThermoforming,
    videoUrl: '/assets/aistudio/20261220-1007-23.4285816_76ea73a1.mp4',
  },
  {
    id: 'vid-sheet-heating-forming',
    title: 'Sheet Heating & Forming Process',
    group: 'process',
    categoryLabel: 'Manufacturing Process',
    shortLabel: 'Process',
    duration: '02:40',
    summary:
      'Overview of roll-fed PVC, PET, APET, and HIPS sheet handling from thermal conditioning to multi-cavity mold forming.',
    poster: IMAGES.infraProduction,
  },
  {
    id: 'vid-die-trimming-qc',
    title: 'Steel-Rule Die Trimming & Quality Check',
    group: 'process',
    categoryLabel: 'Manufacturing Process',
    shortLabel: 'Process',
    duration: '02:04',
    summary:
      'Post-forming trimming, edge inspection, cavity clarity verification, and stacking readiness checks before dispatch.',
    poster: IMAGES.infraQuality,
  },
  {
    id: 'vid-blister-sealing',
    title: 'Blister Packaging & Sealing Showcase',
    group: 'product',
    categoryLabel: 'Product Video',
    shortLabel: 'Product',
    duration: '01:28',
    summary:
      'Close-up look at crystal-clear retail clamshells, slide-card blisters, and heat-sealed display cavities.',
    poster: IMAGES.prodBlister,
  },
  {
    id: 'vid-food-trays',
    title: 'Food Packaging Trays Overview',
    group: 'product',
    categoryLabel: 'Product Video',
    shortLabel: 'Product',
    duration: '01:52',
    summary:
      'Hygienic PET and APET bakery boxes, compartment trays, and hinged containers formed for secure fitment.',
    poster: IMAGES.prodFoodTrays,
  },
  {
    id: 'vid-industrial-trays',
    title: 'Industrial & ESD Component Trays',
    group: 'product',
    categoryLabel: 'Product Video',
    shortLabel: 'Product',
    duration: '01:42',
    summary:
      'Heavy-duty HIPS and PVC handling trays built for stacking automotive parts, hardware, and electronics assemblies.',
    poster: IMAGES.prodIndustrial,
  },
];
