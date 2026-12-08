import type { StaticImageData } from 'next/image';

import workshopSteamImg from '@/src/assets/images/craft_materials_workbench_1796752992381.jpg';
import showroomBredgadeImg from '@/src/assets/images/showroom_bredgade_1796385498711.jpg';
import projectAarhusImg from '@/src/assets/images/project_aarhus_library_1796385499132.jpg';
import projectFrederiksbergImg from '@/src/assets/images/project_frederiksberg_house_1796385498480.jpg';
import projectSkagenImg from '@/src/assets/images/project_skagen_inn_1796385499063.jpg';

import tavolaOiledImg from '@/src/assets/images/tavola_oiled_oak.png';
import tavolaSoapedImg from '@/src/assets/images/tavola_soaped_table_1796676183314.jpg';
import tavolaSmokedImg from '@/src/assets/images/tavola_smoked_table_1796676182961.jpg';

import nordOiledImg from '@/src/assets/images/nord_oiled_boucle.png';
import nordSoapedImg from '@/src/assets/images/nord_soaped_chair_1796676182087.jpg';
import nordLinenImg from '@/src/assets/images/nord_linen_chair_1796676183034.jpg';
import nordTenonImg from '@/src/assets/images/nord_wedged_tenon_detail.png';
import nordBoucleImg from '@/src/assets/images/nord_boucle_macro.png';

import miraUnbleachedImg from '@/src/assets/images/mira_unbleached_flax.png';
import miraChalkImg from '@/src/assets/images/mira_chalk_sofa_1796676184449.jpg';
import miraOatmealImg from '@/src/assets/images/mira_oatmeal_sofa_1796676184074.jpg';

import stakkWalnutImg from '@/src/assets/images/stakk_walnut_steel.png';
import stakkOakImg from '@/src/assets/images/stakk_oak_steel_1796675348953.jpg';

import haloBrassImg from '@/src/assets/images/halo_unlacquered_brass.png';
import haloBronzeImg from '@/src/assets/images/halo_aged_bronze_1796675350197.jpg';

import pietraIvoryImg from '@/src/assets/images/pietra_warm_ivory.png';
import pietraSilverImg from '@/src/assets/images/pietra_silver_travertine_1796675350359.jpg';

import inSituNorrebroImg from '@/src/assets/images/insitu_norrebro_flat.png';
import inSituMalmoImg from '@/src/assets/images/insitu_malmo_table.png';
import workshopQueueImg from '@/src/assets/images/workshop_delivery_queue.png';

export type ImageAsset = string | StaticImageData;

export const STUDIO_INFO = {
  brand: 'KANT Møbelfabrik',
  shortName: 'KANT',
  issue: 'Catalogue Nº 07',
  season: 'Winter 2025/26',
  founded: 1987,
  showroomAddress: 'Bredgade 24, 1260 København K',
  workshopAddress: 'Refshalevej 167, 1432 København K',
  phone: '+45 31 12 87 07',
  email: 'hej@kant.moebel',
  hours: 'Tue–Sat, 10:00–18:00 CET',
  cvr: '11 87 07 24',
  tagline: 'Eleven pieces, revised slowly.',
} as const;

export const IMAGES = {
  tavola: tavolaOiledImg,
  nord: nordOiledImg,
  mira: miraUnbleachedImg,
  stakk: stakkWalnutImg,
  halo: haloBrassImg,
  pietra: pietraIvoryImg,
  nordTenon: nordTenonImg,
  nordBoucle: nordBoucleImg,
  inSituNorrebro: inSituNorrebroImg,
  inSituMalmo: inSituMalmoImg,
  workshopQueue: workshopQueueImg,
  workshopSteam: workshopSteamImg,
  showroomBredgade: showroomBredgadeImg,
  projectAarhus: projectAarhusImg,
  projectFrederiksberg: projectFrederiksbergImg,
  projectSkagen: projectSkagenImg,
} as const;

export type ProductId = 'tavola' | 'nord' | 'mira' | 'stakk' | 'halo' | 'pietra';
export type ProductCategory = 'Seating' | 'Tables' | 'Storage & Lighting';

export interface ProductGalleryItem {
  src: ImageAsset;
  alt: string;
  fig: string;
  caption: string;
  aspectRatio?: '1/1' | '5/4' | '4/3' | '16/9';
}

export interface FinishVariant {
  id: string;
  label: string;
  sku: string;
  swatchHex: string;
  secondaryHex?: string;
  frameSpec: string;
  surfaceSpec: string;
  materialShort: string;
  lead: string;
  price: number;
  careNote: string;
  image: ImageAsset;
  imageAlt: string;
  caption: string;
}

export interface ProductSpec {
  id: ProductId;
  slug: ProductId;
  no: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  material: string;
  lead: string;
  summary: string;
  description: string;
  frameSpec: string;
  surfaceSpec: string;
  dimensions: string;
  widthCm: number;
  heightCm: number;
  depthCm: number;
  seatOrClearanceLabel: string;
  seatOrClearanceValue: string;
  weight: string;
  warranty: string;
  finishes: string[];
  variants: FinishVariant[];
  joineryNote: string;
  careNote: string;
  designerYear: string;
  image: ImageAsset;
  imageAlt: string;
  gallery: ProductGalleryItem[];
  relatedIds: ProductId[];
}

export const POLICY = {
  warrantyShort: '15-year warranty',
  deliveryShort: 'Delivered & unwrapped',
  vatNote: 'Prices include 25% Danish VAT',
  repairNote: 'Lifetime workshop repairs',
};

export const PRODUCT_CATALOGUE: Record<ProductId, ProductSpec> = {
  tavola: {
    id: 'tavola',
    slug: 'tavola',
    no: '001',
    sku: 'K-001-O',
    name: 'Tavola table',
    category: 'Tables',
    price: 2480,
    material: 'Solid oak',
    lead: '8–10 wk',
    summary: 'Full-stave Jutland oak dining and work table with drawbore pegged apron.',
    description:
      'Built from 42 mm full-length staves of air-dried Jutland oak, never finger-jointed. The underside carries brass expansion slots so winter heating and damp August air move the top without splitting a rail.',
    frameSpec: 'Quarter-sawn Jutland oak, hand-oiled',
    surfaceSpec: 'Raw linseed & beeswax finish',
    dimensions: '74 · 220 · 95 cm',
    widthCm: 220,
    heightCm: 74,
    depthCm: 95,
    seatOrClearanceLabel: 'Apron clearance',
    seatOrClearanceValue: '65 cm',
    weight: '64 kg',
    warranty: '15 years structural, lifetime re-planing',
    finishes: ['Oiled natural oak', 'Soap-treated pale oak', 'Smoked ammonia oak'],
    variants: [
      {
        id: 'oiled-oak',
        label: 'Oiled natural oak',
        sku: 'K-001-O',
        swatchHex: '#b98b56',
        frameSpec: 'Quarter-sawn Jutland oak, hand-oiled',
        surfaceSpec: 'Raw linseed & beeswax finish',
        materialShort: 'Solid oiled oak',
        lead: '8–10 wk',
        price: 2480,
        careNote:
          'Wipe daily with a wrung cotton cloth. Re-oil once every twelve months with cold-pressed linseed oil.',
        image: IMAGES.tavola,
        imageAlt: 'Tavola dining table in oiled natural Jutland oak',
        caption: 'Tavola 220 cm edition in oiled Jutland oak. Full-length staves matched by grain.',
      },
      {
        id: 'soaped-oak',
        label: 'Soap-treated pale oak',
        sku: 'K-001-S',
        swatchHex: '#dfd0b6',
        frameSpec: 'Quarter-sawn Jutland oak, white-soaped',
        surfaceSpec: 'Triple-scrubbed natural soap flakes',
        materialShort: 'Pale soaped oak',
        lead: '8–10 wk',
        price: 2560,
        careNote:
          'Clean using mild natural white soap flakes dissolved in lukewarm water to preserve the chalk-pale timber tone.',
        image: tavolaSoapedImg,
        imageAlt: 'Tavola dining table in pale soap-treated Jutland oak in studio light',
        caption: 'Tavola 220 cm in traditional Danish white-soaped oak, keeping the timber chalky and pale.',
      },
      {
        id: 'smoked-oak',
        label: 'Smoked ammonia oak',
        sku: 'K-001-SM',
        swatchHex: '#5c4330',
        frameSpec: 'Fumed Jutland heartwood oak, oiled',
        surfaceSpec: 'Tannin-darkened grain with raw linseed oil',
        materialShort: 'Smoked oak',
        lead: '10–12 wk',
        price: 2740,
        careNote:
          'Fumed colour runs deeply through the heartwood; feed lightly with raw linseed oil every twelve months.',
        image: tavolaSmokedImg,
        imageAlt: 'Tavola dining table in dark smoked ammonia Jutland oak',
        caption: 'Tavola 220 cm in ammonia-fumed Jutland oak—tannins darken evenly all the way through.',
      },
    ],
    joineryNote:
      'Mortise-and-tenon legs secured with offset oak drawbore pegs; legs unbolt cleanly for stairwell access.',
    careNote:
      'Wipe daily with a wrung cotton cloth. Re-oil once every twelve months with cold-pressed linseed oil.',
    designerYear: 'Revised 1994 · Refshalevej workshop',
    image: IMAGES.tavola,
    imageAlt: 'Tavola solid Jutland oak dining table',
    gallery: [
      {
        src: IMAGES.tavola,
        alt: 'Tavola solid Jutland oak dining table',
        fig: 'Fig. 01',
        caption: 'Tavola 220 cm edition in oiled Jutland oak. Full-length staves matched by grain.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.inSituMalmo,
        alt: 'Tavola table set with ceramic cups in Malmö',
        fig: 'Fig. 02',
        caption: 'Item 001, Malmö. Tea for five, chairs for four, someone always stands.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.projectAarhus,
        alt: 'Tavola oak table installed in private reading room in Aarhus',
        fig: 'Fig. 03',
        caption: 'Reading room installation, Aarhus. Paired with Stakk shelving.',
        aspectRatio: '4/3',
      },
    ],
    relatedIds: ['nord', 'stakk', 'pietra'],
  },
  nord: {
    id: 'nord',
    slug: 'nord',
    no: '002',
    sku: 'K-002-B',
    name: 'Nord lounge chair',
    category: 'Seating',
    price: 1240,
    material: 'Oak · bouclé',
    lead: '6–8 wk',
    summary: 'Steam-bent European oak lounge chair upholstered in undyed Porto wool bouclé.',
    description:
      'Bent, not cut. The frame is steamed for four hours and persuaded into shape by hand, which is why no two chairs creak in quite the same key. Proportioned for reading without slouching.',
    frameSpec: 'Steam-bent oak, oiled',
    surfaceSpec: 'Undyed wool bouclé',
    dimensions: '84 · 72 · 78 cm',
    widthCm: 72,
    heightCm: 84,
    depthCm: 78,
    seatOrClearanceLabel: 'Seat height',
    seatOrClearanceValue: '41 cm',
    weight: '14 kg',
    warranty: '15 years, then we still answer',
    finishes: ['Oiled oak / Undyed bouclé', 'Soaped oak / Undyed bouclé', 'Oiled oak / Normandy linen'],
    variants: [
      {
        id: 'oiled-boucle',
        label: 'Oiled oak / Undyed bouclé',
        sku: 'K-002-OB',
        swatchHex: '#b98b56',
        secondaryHex: '#ede6da',
        frameSpec: 'Steam-bent oak, oiled',
        surfaceSpec: 'Undyed Porto wool bouclé (640 gsm)',
        materialShort: 'Oak · bouclé',
        lead: '6–8 wk',
        price: 1240,
        careNote:
          'Brush wool bouclé softly with a garment brush twice a year. Wipe oiled oak arms with a damp cloth.',
        image: IMAGES.nord,
        imageAlt: 'Nord lounge chair in oiled oak and undyed Porto wool bouclé',
        caption: 'Nord chair in oiled oak and undyed Porto bouclé. Dimensions as measured, not as marketed.',
      },
      {
        id: 'soaped-boucle',
        label: 'Soaped oak / Undyed bouclé',
        sku: 'K-002-SB',
        swatchHex: '#dfd0b6',
        secondaryHex: '#ede6da',
        frameSpec: 'Steam-bent oak, white-soaped',
        surfaceSpec: 'Undyed Porto wool bouclé (640 gsm)',
        materialShort: 'Pale oak · bouclé',
        lead: '7–9 wk',
        price: 1290,
        careNote:
          'Refresh pale oak rails annually with natural soap flakes; brush bouclé gently along the loop nap.',
        image: nordSoapedImg,
        imageAlt: 'Nord lounge chair in pale soap-treated steam-bent oak and undyed wool bouclé',
        caption: 'Nord chair in pale soap-washed oak frame paired with raw Porto wool bouclé.',
      },
      {
        id: 'oiled-linen',
        label: 'Oiled oak / Normandy linen',
        sku: 'K-002-OL',
        swatchHex: '#b98b56',
        secondaryHex: '#c7bba8',
        frameSpec: 'Steam-bent oak, oiled',
        surfaceSpec: 'Stonewashed Normandy flax linen (480 gsm)',
        materialShort: 'Oak · linen',
        lead: '6–8 wk',
        price: 1190,
        careNote:
          'Unzip linen cushions for cool delicate wash; wipe oiled oak arms with a wrung cotton cloth.',
        image: nordLinenImg,
        imageAlt: 'Nord lounge chair in oiled oak with stonewashed Normandy flax linen cushions',
        caption: 'Nord chair in oiled Jutland oak upholstered in crisp stonewashed Normandy flax linen.',
      },
    ],
    joineryNote:
      'Wedged through-tenons on the armrest transitions; glued once and mechanically locked with contrasting heartwood wedges.',
    careNote:
      'Brush wool bouclé softly with a garment brush twice a year. Wipe oak arms with a damp cloth.',
    designerYear: 'Drawn 1987 · Revised 2019',
    image: IMAGES.nord,
    imageAlt: 'Nord lounge chair, steam-bent oak with undyed wool bouclé',
    gallery: [
      {
        src: IMAGES.nord,
        alt: 'Nord lounge chair, three-quarter view',
        fig: 'Fig. 02',
        caption: 'Nord chair, three-quarter view. Dimensions as measured, not as marketed.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.nordTenon,
        alt: 'Wedged tenon joint on the Nord armrest',
        fig: 'Fig. 03',
        caption: 'Wedged tenon, armrest. Glued once, held forever.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.nordBoucle,
        alt: 'Undyed wool bouclé, macro texture',
        fig: 'Fig. 04',
        caption: 'Undyed bouclé, loom-fresh from Porto. It pills once, then behaves.',
        aspectRatio: '1/1',
      },
    ],
    relatedIds: ['pietra', 'mira', 'halo'],
  },
  mira: {
    id: 'mira',
    slug: 'mira',
    no: '003',
    sku: 'K-003-L',
    name: 'Mira sofa',
    category: 'Seating',
    price: 3150,
    material: 'Normandy linen',
    lead: '10–12 wk',
    summary: 'Deep three-seat sofa with removable stonewashed Normandy linen slipcovers.',
    description:
      'Built over a kiln-dried beech and oak sub-frame suspended with natural jute webbing and pocketed latex-wool cushions. Every textile panel zips off cleanly for seasonal airing or replacement after a decade.',
    frameSpec: 'Concealed oak & beech plinth',
    surfaceSpec: '480 gsm stonewashed Normandy linen',
    dimensions: '76 · 214 · 94 cm',
    widthCm: 214,
    heightCm: 76,
    depthCm: 94,
    seatOrClearanceLabel: 'Seat height',
    seatOrClearanceValue: '40 cm',
    weight: '58 kg',
    warranty: '15 years frame, spare covers stocked permanently',
    finishes: ['Unbleached flax linen', 'Chalk linen', 'Oatmeal wool-linen weave'],
    variants: [
      {
        id: 'unbleached-flax',
        label: 'Unbleached flax linen',
        sku: 'K-003-UF',
        swatchHex: '#c9bda8',
        secondaryHex: '#b98b56',
        frameSpec: 'Concealed oak & beech plinth',
        surfaceSpec: '480 gsm unbleached Normandy flax linen',
        materialShort: 'Normandy linen',
        lead: '10–12 wk',
        price: 3150,
        careNote:
          'Vacuum weekly with soft brush nozzle. Cold gentle wash covers and refit slightly damp to preserve drape.',
        image: IMAGES.mira,
        imageAlt: 'Mira three-seat sofa in unbleached Normandy flax linen',
        caption: 'Mira three-seat edition with unbleached Normandy flax covers.',
      },
      {
        id: 'chalk-linen',
        label: 'Chalk linen',
        sku: 'K-003-CL',
        swatchHex: '#ece8df',
        secondaryHex: '#b98b56',
        frameSpec: 'Concealed oak & beech plinth',
        surfaceSpec: 'Sun-washed chalk Normandy linen (480 gsm)',
        materialShort: 'Chalk linen',
        lead: '10–12 wk',
        price: 3220,
        careNote:
          'Wash removable chalk slipcovers cold at 30°C with mild pH-neutral soap and air-dry out of harsh midday sun.',
        image: miraChalkImg,
        imageAlt: 'Mira three-seat oak-plinth sofa in crisp chalk Normandy linen',
        caption: 'Mira three-seat sofa finished in cool chalk-toned stonewashed linen slipcovers.',
      },
      {
        id: 'oatmeal-wool',
        label: 'Oatmeal wool-linen weave',
        sku: 'K-003-OW',
        swatchHex: '#7d7263',
        secondaryHex: '#b98b56',
        frameSpec: 'Concealed oak & beech plinth',
        surfaceSpec: 'Heavyweight Porto wool & flax weave (590 gsm)',
        materialShort: 'Wool-linen weave',
        lead: '12–14 wk',
        price: 3420,
        careNote:
          'Brush wool-linen covers seasonally or spot-clean with cool water; dry-clean removable panels if needed.',
        image: miraOatmealImg,
        imageAlt: 'Mira three-seat sofa tailored in textured dark oatmeal wool-linen weave',
        caption: 'Mira three-seat sofa tailored in coarse oatmeal wool-linen from Porto and Normandy.',
      },
    ],
    joineryNote:
      'Corner-blocked solid timber frame reinforced with pegged dowels; zero particleboard or stapled chipboard.',
    careNote:
      'Vacuum weekly with soft brush nozzle. Cold gentle wash covers and refit slightly damp to preserve drape.',
    designerYear: 'Introduced 2004 · Revised 2021',
    image: IMAGES.mira,
    imageAlt: 'Mira three-seat sofa in stonewashed Normandy linen',
    gallery: [
      {
        src: IMAGES.mira,
        alt: 'Mira three-seat sofa in Normandy linen',
        fig: 'Fig. 01',
        caption: 'Mira three-seat edition with unbleached Normandy flax covers.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.projectFrederiksberg,
        alt: 'Mira sofa paired with Nord chair in a Frederiksberg living room',
        fig: 'Fig. 02',
        caption: 'Frederiksberg townhouse installation paired with Nord and Pietra.',
        aspectRatio: '4/3',
      },
    ],
    relatedIds: ['nord', 'pietra', 'tavola'],
  },
  stakk: {
    id: 'stakk',
    slug: 'stakk',
    no: '004',
    sku: 'K-004-W',
    name: 'Stakk shelf',
    category: 'Storage & Lighting',
    price: 1690,
    material: 'Walnut · steel',
    lead: '4–6 wk',
    summary: 'Modular wall-anchored shelving system in oiled walnut and powder-matte blackened steel.',
    description:
      'A dry-assembled library system designed to cross moves and apartment walls without sagging under art monographs. Turned brass sleeves level each upright on uneven nineteenth-century floorboards.',
    frameSpec: '8 mm hot-rolled blackened steel uprights',
    surfaceSpec: 'Solid European walnut shelves, 28 mm',
    dimensions: '192 · 160 · 34 cm',
    widthCm: 160,
    heightCm: 192,
    depthCm: 34,
    seatOrClearanceLabel: 'Shelf span',
    seatOrClearanceValue: '34 cm bay pitch',
    weight: '47 kg',
    warranty: '15 years structural, expandable bays available',
    finishes: ['Oiled walnut / Blackened steel', 'Oiled oak / Blackened steel'],
    variants: [
      {
        id: 'walnut-steel',
        label: 'Oiled walnut / Blackened steel',
        sku: 'K-004-WS',
        swatchHex: '#5e402c',
        secondaryHex: '#252422',
        frameSpec: '8 mm hot-rolled blackened steel uprights',
        surfaceSpec: 'Solid European walnut shelves, 28 mm',
        materialShort: 'Walnut · steel',
        lead: '4–6 wk',
        price: 1690,
        careNote:
          'Dust steel with dry cloth; keep walnut out of direct radiator heat and re-oil shelves every two years.',
        image: IMAGES.stakk,
        imageAlt: 'Stakk modular bookshelf in oiled European walnut and blackened steel',
        caption: 'Stakk two-bay configuration in oiled European walnut and hot-rolled blackened steel.',
      },
      {
        id: 'oak-steel',
        label: 'Oiled oak / Blackened steel',
        sku: 'K-004-OS',
        swatchHex: '#b98b56',
        secondaryHex: '#252422',
        frameSpec: '8 mm hot-rolled blackened steel uprights',
        surfaceSpec: 'Solid quarter-sawn Jutland oak shelves, 28 mm',
        materialShort: 'Oak · steel',
        lead: '4–6 wk',
        price: 1540,
        careNote:
          'Wipe oak shelves with a lightly damp cloth and feed with cold-pressed linseed oil every two years.',
        image: stakkOakImg,
        imageAlt: 'Stakk modular bookshelf in pale oiled Jutland oak and blackened steel',
        caption: 'Stakk two-bay shelving fitted with lighter oiled Jutland oak planks on blackened steel.',
      },
    ],
    joineryNote:
      'Machined brass pins drop directly into slotted steel uprights—expandable left or right in 80 cm increments.',
    careNote:
      'Dust steel with dry cloth; keep walnut out of direct radiator heat and re-oil shelves every two years.',
    designerYear: 'Revised 2012 · Modular spec',
    image: IMAGES.stakk,
    imageAlt: 'Stakk walnut and blackened steel modular bookshelf',
    gallery: [
      {
        src: IMAGES.stakk,
        alt: 'Stakk walnut and blackened steel modular bookshelf',
        fig: 'Fig. 01',
        caption: 'Stakk two-bay configuration in oiled European walnut.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.projectAarhus,
        alt: 'Stakk shelving flanking a study table in Aarhus',
        fig: 'Fig. 02',
        caption: 'Three-bay library wall in Aarhus, loaded with architectural monographs.',
        aspectRatio: '4/3',
      },
    ],
    relatedIds: ['tavola', 'halo', 'nord'],
  },
  halo: {
    id: 'halo',
    slug: 'halo',
    no: '005',
    sku: 'K-005-H',
    name: 'Halo lamp',
    category: 'Storage & Lighting',
    price: 420,
    material: 'Washi · brass',
    lead: 'In stock',
    summary: 'Hand-spun unlacquered brass lantern diffused through double-ply kozo washi paper.',
    description:
      'Casts warm, glare-free light across timber tables without harsh shadow edges. Turned brass collar darkens naturally from hand contact and coastal air, while replacement shades ship flat from Copenhagen.',
    frameSpec: 'Solid unlacquered brushed brass',
    surfaceSpec: 'Hand-formed double-ply kozo washi',
    dimensions: '32 · 42 · 42 cm',
    widthCm: 42,
    heightCm: 32,
    depthCm: 42,
    seatOrClearanceLabel: 'Cord length',
    seatOrClearanceValue: '300 cm braided linen',
    weight: '2.1 kg',
    warranty: '15 years electrical & brass hardware',
    finishes: ['Unlacquered brass / Warm washi', 'Aged bronze / Warm washi'],
    variants: [
      {
        id: 'unlacquered-brass',
        label: 'Unlacquered brass / Warm washi',
        sku: 'K-005-UB',
        swatchHex: '#c9a45c',
        secondaryHex: '#f3ede0',
        frameSpec: 'Solid unlacquered brushed brass',
        surfaceSpec: 'Hand-formed double-ply kozo washi',
        materialShort: 'Washi · brass',
        lead: 'In stock',
        price: 420,
        careNote:
          'Dust paper shade gently with a feather duster or dry brush. Never polish brass unless bright sheen is desired.',
        image: IMAGES.halo,
        imageAlt: 'Halo pendant lamp in brushed unlacquered brass and kozo washi paper',
        caption: 'Halo 42 cm shade with unlacquered brushed brass collar and braided linen suspension cord.',
      },
      {
        id: 'aged-bronze',
        label: 'Aged bronze / Warm washi',
        sku: 'K-005-AB',
        swatchHex: '#5a4a3a',
        secondaryHex: '#f3ede0',
        frameSpec: 'Hand-patinated dark bronze collar',
        surfaceSpec: 'Hand-formed pleated double-ply kozo washi',
        materialShort: 'Washi · bronze',
        lead: '2–3 wk',
        price: 460,
        careNote:
          'Wipe dark patinated bronze lightly with a dry cloth only; avoid abrasive metal polishes on the finish.',
        image: haloBronzeImg,
        imageAlt: 'Halo pendant lamp with dark patinated aged bronze collar and pleated washi shade',
        caption: 'Halo 42 cm shade suspended from a hand-patinated dark bronze canopy and ring.',
      },
    ],
    joineryNote:
      'Spun brass top ring and spring-wire ribs assemble without glue so damaged paper shades can be swapped in minutes.',
    careNote:
      'Dust paper shade gently with a feather duster or dry brush. Never polish brass unless bright sheen is desired.',
    designerYear: 'Introduced 2016 · Stocked in Copenhagen',
    image: IMAGES.halo,
    imageAlt: 'Halo pendant lamp in kozo washi paper and brushed brass',
    gallery: [
      {
        src: IMAGES.halo,
        alt: 'Halo pendant lamp in kozo washi paper and brushed brass',
        fig: 'Fig. 01',
        caption: 'Halo 42 cm shade with braided linen suspension cord.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.projectSkagen,
        alt: 'Halo pendant lamps suspended above oak tables in Skagen',
        fig: 'Fig. 02',
        caption: 'Series of five Halo lamps in the Skagen dining room.',
        aspectRatio: '16/9',
      },
    ],
    relatedIds: ['tavola', 'pietra', 'nord'],
  },
  pietra: {
    id: 'pietra',
    slug: 'pietra',
    no: '006',
    sku: 'K-006-T',
    name: 'Pietra table',
    category: 'Tables',
    price: 680,
    material: 'Travertine',
    lead: '3–4 wk',
    summary: 'Cross-slotted Roman travertine side and low coffee table honed matte by hand.',
    description:
      'Cut from open-pore Tivoli travertine slabs and dry-slotted into two interlocking vertical planes supporting a bevelled round top. Heavy enough to anchor a reading chair, compact enough for small flats.',
    frameSpec: 'Interlocking 24 mm Roman travertine plinth',
    surfaceSpec: 'Unfilled matte-honed Tivoli stone',
    dimensions: '46 · 54 · 54 cm',
    widthCm: 54,
    heightCm: 46,
    depthCm: 54,
    seatOrClearanceLabel: 'Top thickness',
    seatOrClearanceValue: '2.4 cm bevelled',
    weight: '26 kg',
    warranty: '15 years stone cutting & fitting',
    finishes: ['Warm ivory Tivoli travertine', 'Silver-veined travertine'],
    variants: [
      {
        id: 'warm-ivory',
        label: 'Warm ivory Tivoli travertine',
        sku: 'K-006-WI',
        swatchHex: '#dfd5c3',
        frameSpec: 'Interlocking 24 mm Roman travertine plinth',
        surfaceSpec: 'Unfilled matte-honed warm ivory stone',
        materialShort: 'Ivory travertine',
        lead: '3–4 wk',
        price: 680,
        careNote:
          'Blot coffee or wine promptly; clean using pH-neutral stone soap. Avoid vinegar or citrus cleaners.',
        image: IMAGES.pietra,
        imageAlt: 'Pietra low side table in warm ivory Tivoli travertine',
        caption: 'Pietra side table in warm ivory Tivoli travertine showing open mineral pores along the bevel.',
      },
      {
        id: 'silver-veined',
        label: 'Silver-veined travertine',
        sku: 'K-006-SV',
        swatchHex: '#8d8e88',
        frameSpec: 'Interlocking 24 mm Roman silver travertine plinth',
        surfaceSpec: 'Unfilled matte-honed cool grey-veined stone',
        materialShort: 'Silver travertine',
        lead: '4–6 wk',
        price: 740,
        careNote:
          'Wipe cool silver-veined travertine with pH-neutral Marseilles soap; natural pores deepen with everyday patina.',
        image: pietraSilverImg,
        imageAlt: 'Pietra low side table in cool grey silver-veined Roman travertine',
        caption: 'Pietra side table cut from mineral-rich cool silver-veined Roman travertine.',
      },
    ],
    joineryNote:
      'Precision-milled dry slot base with concealed cork pads; ships in a timber crate and assembles without tools.',
    careNote:
      'Blot coffee or wine promptly; clean using pH-neutral stone soap. Avoid vinegar or citrus cleaners.',
    designerYear: 'Introduced 2018 · Cut in Tivoli, finished in DK',
    image: IMAGES.pietra,
    imageAlt: 'Pietra matte honed travertine side table',
    gallery: [
      {
        src: IMAGES.pietra,
        alt: 'Pietra matte honed travertine side table',
        fig: 'Fig. 01',
        caption: 'Pietra side table showing open travertine pores along the bevel.',
        aspectRatio: '1/1',
      },
      {
        src: IMAGES.showroomBredgade,
        alt: 'Travertine table positioned in the Bredgade showroom',
        fig: 'Fig. 02',
        caption: 'Bredgade showroom layout pairing travertine with oiled oak seating.',
        aspectRatio: '16/9',
      },
    ],
    relatedIds: ['nord', 'mira', 'halo'],
  },
};

// Backwards-compatible exports for existing helpers
export const PRODUCTS = PRODUCT_CATALOGUE;
export const PRODUCT_LIST: ProductSpec[] = Object.values(PRODUCT_CATALOGUE);

export function resolveProductFinish(productId: ProductId, finishKeyOrLabel?: string): FinishVariant {
  const product = PRODUCT_CATALOGUE[productId];
  const fallback = product.variants[0];
  if (!finishKeyOrLabel) return fallback;
  const trimmed = finishKeyOrLabel.trim();
  const match = product.variants.find(
    v => v.id === trimmed || v.label.toLowerCase() === trimmed.toLowerCase()
  );
  return match || fallback;
}

export function makeVariantKey(id: ProductId, finishId?: string): string {
  const variant = resolveProductFinish(id, finishId);
  return `${id}::${variant.id}`;
}

export function parseVariantKey(
  rawKey: string
): { id: ProductId; variant: FinishVariant; key: string } | null {
  const [rawId, rawFinish] = rawKey.split('::');
  if (!rawId || !(rawId in PRODUCT_CATALOGUE)) return null;
  const id = rawId as ProductId;
  const variant = resolveProductFinish(id, rawFinish);
  return {
    id,
    variant,
    key: `${id}::${variant.id}`,
  };
}

export interface MaterialEntry {
  no: string;
  name: string;
  origin: string;
  shortDesc: string;
  specification: string;
  agingNote: string;
  careGuide: string;
  usedIn: ProductId[];
}

export const MATERIALS: MaterialEntry[] = [
  {
    no: 'M.01',
    name: 'Oak',
    origin: 'Jutland, DK',
    shortDesc: 'FSC-certified; air-dried twenty-four months before we dare touch it.',
    specification:
      'Slow-grown European Quercus robur harvested in winter from managed Jutland estates. Air-seasoned outdoors for two winters before final kiln conditioning to 8% moisture.',
    agingNote:
      'Warm amber patina develops naturally over years of daylight and hand contact.',
    careGuide:
      'Wipe with a lightly damp cotton cloth. Feed dry grain annually with cold-pressed raw linseed oil.',
    usedIn: ['tavola', 'nord', 'mira'],
  },
  {
    no: 'M.02',
    name: 'Wool',
    origin: 'Porto, PT',
    shortDesc: 'Undyed bouclé from a mill that has woven one fabric since 1968.',
    specification:
      'Heavyweight 640 gsm looped wool-blend upholstery spun from unbleached Iberian and Nordic fleeces without optical brighteners or synthetic stain coatings.',
    agingNote:
      'Natural lanolin resists light spills; gentle surface pilling settles after the first season.',
    careGuide:
      'Brush softly along the nap and spot-dab cool water promptly without rubbing.',
    usedIn: ['nord'],
  },
  {
    no: 'M.03',
    name: 'Linen',
    origin: 'Normandy, FR',
    shortDesc: 'Stonewashed, never bleached. Softens with age, like a good argument.',
    specification:
      'Long-staple flax retted in coastal Normandy fields and woven at 480 gsm for dense abrasion resistance (45,000 Martindale cycles) while retaining breathable slub.',
    agingNote:
      'Relaxes subtly around seat cushions while keeping crisp seam lines.',
    careGuide:
      'Removable slipcovers wash cold at 30°C on wool/delicate cycle and dry flat.',
    usedIn: ['mira', 'nord'],
  },
  {
    no: 'M.04',
    name: 'Travertine',
    origin: 'Tivoli, IT',
    shortDesc: 'Honed matte by hand. Every table is a different page of the quarry.',
    specification:
      'Sedimentary limestone quarried outside Rome, sawn against the vein and left unfilled to celebrate natural mineral cavities and tonal banding.',
    agingNote:
      'Edges burnish lightly from hand contact without losing their chalk-matte calm.',
    careGuide:
      'Clean with warm water and pH-neutral Marseilles soap; avoid acidic sprays.',
    usedIn: ['pietra'],
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  summary: string;
  detail: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Timber Selection & Seasoning',
    duration: '24 months',
    summary: 'Every plank is air-dried outdoors before entering our Refshalevej bench room.',
    detail:
      'Rushing wood in high-heat kilns leaves internal tension that warps joints years later. We stack rough-sawn Jutland boules under open eaves for two full winters so planks settle at their own pace.',
  },
  {
    step: '02',
    title: 'Four-Hour Steam Bending',
    duration: '4 hrs + 72 hr set',
    summary: 'Curved Nord armrests and back rails are bent whole rather than cut across grain.',
    detail:
      'Cutting curves leaves short, fragile wood fibers. Steaming straight-grained oak at 100°C lets our joiners pull continuous rails around cast-iron jigs, preserving full structural strength.',
  },
  {
    step: '03',
    title: 'Wedged Through-Tenon Joinery',
    duration: 'Hand-fitted',
    summary: 'Mechanical locks designed to outlast adhesives and invite future repair.',
    detail:
      'Critical joints rely on tight shoulders, drawbore oak pegs, and contrasting heartwood wedges driven home by mallet. If a joint loosens after thirty years, we can re-wedge it in an afternoon.',
  },
  {
    step: '04',
    title: 'Linseed Oil & Blanket Delivery',
    duration: '3 coats · Zero foam',
    summary: 'Hand-rubbed plant oil finish followed by reusable wool-blanket transport.',
    detail:
      'We avoid polyurethane lacquer that cracks and cannot be spot-repaired. Pieces cure for seventy-two hours, then travel to your flat wrapped in quilted wool blankets—carried up the stairs by two of us.',
  },
];

export type ProjectCategory = 'Residential' | 'Hospitality' | 'Public & Studio';

export interface ProjectCaseStudy {
  slug: string;
  no: string;
  title: string;
  location: string;
  year: string;
  category: ProjectCategory;
  client: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  specifiedPieces: ProductId[];
  image: ImageAsset;
  imageAlt: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'aarhus-reading-room',
    no: 'P.01',
    title: 'Aarhus Private Reading Room',
    location: 'Aarhus, DK',
    year: '2025',
    category: 'Public & Studio',
    client: 'Stiftelsen Nordisk Arkiv',
    summary: 'A quiet architectural research library furnished with full-stave oak worktables and modular walnut shelving.',
    challenge:
      'The client needed acoustic warmth and load-bearing shelving for 3,200 oversize art and architecture volumes inside a concrete-and-plaster pavilion with uneven poured floors.',
    approach:
      'We installed three continuous bays of Stakk walnut shelving anchored cleanly to masonry studs, paired with custom 220 cm Tavola tables oiled to absorb glare from tall north-facing steel windows.',
    outcome:
      'Zero shelf deflection after eighteen months of full archival load, and an acoustic space calm enough for four researchers to work side by side without partition walls.',
    deliverables: ['3 × Stakk modular wall bays', '2 × Tavola 220 cm worktables', 'Custom brass levelling plinths'],
    specifiedPieces: ['tavola', 'stakk'],
    image: IMAGES.projectAarhus,
    imageAlt: 'Aarhus architectural reading room with solid oak table and walnut shelving',
  },
  {
    slug: 'frederiksberg-townhouse',
    no: 'P.02',
    title: 'Frederiksberg Apartment',
    location: 'Frederiksberg, DK',
    year: '2024',
    category: 'Residential',
    client: 'Private Residence (Family of Four)',
    summary: 'Warm lime-washed salon anchored by removable Normandy linen seating, steam-bent oak, and Roman travertine.',
    challenge:
      'A narrow nineteenth-century corner apartment required durable everyday seating for a young family without crowding narrow double doors or sacrificing quiet visual rhythm.',
    approach:
      'We specified the Mira three-seat sofa with spare washable flax slipcovers, paired with a single Nord lounge chair oriented toward garden light and a Pietra table compact enough to move beside either seat.',
    outcome:
      'Delivered up three flights of winding timber stairs with zero doorway adjustments; slipcovers have already survived two winters of family life with zero discoloration.',
    deliverables: ['1 × Mira sofa + spare cover set', '1 × Nord lounge chair', '1 × Pietra travertine table'],
    specifiedPieces: ['mira', 'nord', 'pietra'],
    image: IMAGES.projectFrederiksberg,
    imageAlt: 'Frederiksberg townhouse living room with Normandy linen sofa and oak chair',
  },
  {
    slug: 'skagen-seaside-inn',
    no: 'P.03',
    title: 'Skagen Coastal Dining Room',
    location: 'Skagen, North Jutland',
    year: '2025',
    category: 'Hospitality',
    client: 'Klitgården Spisestue',
    summary: 'Coastal restaurant room outfitted with oiled oak tables and warm kozo washi lighting built for sea air.',
    challenge:
      'Salty North Sea air corrodes plated fixtures and peels lacquered tabletops within two seasons, while evening dining demanded intimate illumination without harsh downlights.',
    approach:
      'All tables were supplied in raw-linseed Tavola oak—allowing staff to re-oil scratches in-house every quarter—under five unlacquered brass Halo lamps that weather gracefully in coastal humidity.',
    outcome:
      'Forty covers seated nightly across sixteen months with zero finish delamination; brass collars have developed an even sea-air patina matching the lime walls.',
    deliverables: ['6 × Tavola dining tables', '5 × Halo 42 cm brass & washi lamps', 'Quarterly re-oiling kit'],
    specifiedPieces: ['tavola', 'halo'],
    image: IMAGES.projectSkagen,
    imageAlt: 'Skagen boutique coastal inn dining room with oak tables and glowing paper lamps',
  },
  {
    slug: 'norrebro-morning-flat',
    no: 'P.04',
    title: 'Nørrebro Corner Flat',
    location: 'København N, DK',
    year: '2023',
    category: 'Residential',
    client: 'Second-Owner Restoration & Study',
    summary: 'A 1998 Nord lounge chair returned to the workshop after twenty-five years for fresh Porto bouclé and re-oiling.',
    challenge:
      'Purchased secondhand by its second owner, the original steam-bent oak frame remained structurally tight while twenty-five years of wool upholstery showed sunlit wear.',
    approach:
      'Our Refshalevej upholsterers stripped the cushion, checked every wedged tenon, lightly hand-scraped water rings from the oak arms, and re-covered the seat in fresh undyed Porto bouclé.',
    outcome:
      'Returned to service in three weeks for a fraction of the cost of a new chair—our favorite proof that furniture should outlive its first owner.',
    deliverables: ['Frame inspection & re-oiling', 'Full cushion re-upholstery in Porto bouclé', 'Updated brass workshop stamp'],
    specifiedPieces: ['nord', 'pietra'],
    image: IMAGES.inSituNorrebro,
    imageAlt: 'Restored Nord chair beside a sunlit window in a Nørrebro flat',
  },
];

export interface Craftsperson {
  name: string;
  role: string;
  tenure: string;
  bio: string;
}

export const CRAFTSPEOPLE: Craftsperson[] = [
  {
    name: 'Henrik Møller',
    role: 'Founder & Master Cabinetmaker',
    tenure: 'Since 1987',
    bio: 'Trained at the Copenhagen Cabinetmakers’ Guild in 1981. Oversaw the steam-bending jigs for the original Nord chair and still approves every rough-sawn Jutland oak boule.',
  },
  {
    name: 'Signe Lindholm',
    role: 'Lead Upholsterer & Textile Buyer',
    tenure: 'Since 2006',
    bio: 'Coordinates directly with family-run mills in Porto and flax growers in Normandy. Leads our workshop re-upholstery bench for returning heirloom pieces.',
  },
  {
    name: 'Kasper Vestergaard',
    role: 'Joinery & Architectural Specifier',
    tenure: 'Since 2014',
    bio: 'Translates architectural floor plans into custom Tavola spans and Stakk shelving layouts for libraries, inns, and private residences across Scandinavia.',
  },
  {
    name: 'Freja Nissen',
    role: 'Order Desk & Restoration Coordinator',
    tenure: 'Since 2018',
    bio: 'Manages Bredgade showroom appointments, blanket-wrapped European van routing, and lifetime repair intake—no automated call trees.',
  },
];

export interface TimelineEntry {
  year: string;
  title: string;
  note: string;
}

export const TIMELINE: TimelineEntry[] = [
  {
    year: '1987',
    title: 'First bench on Refshaleøen',
    note: 'Henrik Møller opens KANT with three pieces: a stool, a bench, and the early prototype for Item 002.',
  },
  {
    year: '1994',
    title: 'The eleven-piece rule',
    note: 'Instead of releasing annual seasonal collections, the workshop commits to maintaining at most eleven core pieces—revising them only when joinery or material sourcing can be improved.',
  },
  {
    year: '2009',
    title: 'Bredgade showroom opens',
    note: 'A quiet ground-floor room at Bredgade 24 opens by appointment and walk-in, allowing visitors to test cushions and borrow oak and linen samples overnight.',
  },
  {
    year: '2025',
    title: 'Catalogue Nº 07',
    note: 'Thirty-eight years on, repairs still share bench space with new commissions, and spare slipcovers and washi shades remain stocked for every piece ever built.',
  },
];

export interface FAQItem {
  category: 'Shipping' | 'Assembly' | 'Care & Repairs';
  q: string;
  a: string;
}

export const FAQS: FAQItem[] = [
  {
    category: 'Shipping',
    q: 'How does white-glove shipping work?',
    a: 'Across Denmark and neighboring Scandinavian cities, two of our own workshop team carry your furniture inside, unwrap the reusable quilted wool blankets, place each piece where it belongs, and remove every scrap of packing.',
  },
  {
    category: 'Shipping',
    q: 'Do you ship outside Scandinavia?',
    a: 'Yes. Across Europe we consolidate routes with our own van whenever possible; further afield we partner with specialist art and furniture freight handlers using timber crates rather than single-use foam.',
  },
  {
    category: 'Assembly',
    q: 'Do your pieces require assembly?',
    a: 'Chairs and sofas arrive fully assembled. Large dining tables like the Tavola 220 cm and modular Stakk shelving ship with legs or uprights detached for tight stairwells, accompanied by brass bolts, a hex key, and printed workshop notes.',
  },
  {
    category: 'Shipping',
    q: 'Can I track my order and schedule a delivery window?',
    a: 'Yes. Once your piece finishes its seventy-two-hour oil cure, Freja at our order desk emails or calls to agree on a two-hour delivery window, followed by live driver contact on delivery day.',
  },
  {
    category: 'Care & Repairs',
    q: 'What happens if a piece arrives damaged or needs repair years later?',
    a: 'If transit damage occurs, we either dispatch a trusted local cabinetmaker immediately or replace the piece at zero cost. Beyond the 15-year structural warranty, lifetime workshop repairs are free for original joinery.',
  },
  {
    category: 'Care & Repairs',
    q: 'Can I order fabric swatches or custom table dimensions?',
    a: 'Yes. We post complimentary oak, walnut, bouclé, and Normandy linen swatch envelopes from Copenhagen, and our bench builds Tavola tables in custom 180–280 cm lengths upon request.',
  },
];
