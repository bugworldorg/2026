import type {
  ChuteId,
  CourierProfile,
  ParcelFormat,
  PostalRoute,
  PostalStation,
  TinyParcel,
} from '../types/delivery';

export const CHUTES: Array<{
  id: ChuteId;
  name: string;
  code: string;
  routeId: string;
  zone: string;
  description: string;
}> = [
  {
    id: 'moss-floor',
    name: 'Moss Floor',
    code: 'A1',
    routeId: 'route-moss',
    zone: 'Lower terrace',
    description: 'Low-grade floor runs suited to heavier matchboxes and rolled maps.',
  },
  {
    id: 'window-sill',
    name: 'Window Sill',
    code: 'B2',
    routeId: 'route-sill',
    zone: 'East ledge',
    description: 'Bright brass rail delivering folded notes and dry correspondence.',
  },
  {
    id: 'pebble-shelf',
    name: 'Pebble Shelf',
    code: 'C3',
    routeId: 'route-pebble',
    zone: 'Middle rack',
    description: 'Steady curved track built for fragile vials and tiny keepsakes.',
  },
  {
    id: 'fern-canopy',
    name: 'Fern Canopy',
    code: 'D4',
    routeId: 'route-fern',
    zone: 'Upper frond',
    description: 'Quiet high line carrying urgent clover letters and seed packets.',
  },
];

export const STATIONS: PostalStation[] = [
  {
    id: 'central-office',
    name: 'Central Sorting Office',
    shortLabel: 'Sorting Office',
    x: 200,
    y: 230,
    elevation: '0 mm datum',
    description: 'Main counter where every parcel is weighed, stamped BUGAPP-006, and assigned a free courier run.',
  },
  {
    id: 'moss-floor',
    name: 'Moss Floor Depot',
    shortLabel: 'Moss Floor',
    chuteId: 'moss-floor',
    x: 420,
    y: 335,
    elevation: '-18 mm',
    description: 'Cool mossy clearing at the base of the department floorplan.',
  },
  {
    id: 'window-sill',
    name: 'Window Sill Station',
    shortLabel: 'Window Sill',
    chuteId: 'window-sill',
    x: 560,
    y: 105,
    elevation: '+64 mm',
    description: 'Sunlit limestone ledge serving the east courier rail.',
  },
  {
    id: 'pebble-shelf',
    name: 'Pebble Shelf Post',
    shortLabel: 'Pebble Shelf',
    chuteId: 'pebble-shelf',
    x: 690,
    y: 255,
    elevation: '+22 mm',
    description: 'Mid-level sorting cairn stocked with spare cotton twine and paper slips.',
  },
  {
    id: 'fern-canopy',
    name: 'Fern Canopy Drop',
    shortLabel: 'Fern Canopy',
    chuteId: 'fern-canopy',
    x: 345,
    y: 80,
    elevation: '+88 mm',
    description: 'Shaded leaf-tip drop box with quiet updraft clearance.',
  },
  {
    id: 'desk-lamp',
    name: 'Brass Lamp Annex',
    shortLabel: 'Lamp Annex',
    x: 820,
    y: 155,
    elevation: '+46 mm',
    description: 'Transfer bench connecting late-afternoon routes back to the sorting room.',
  },
];

export const ROUTES: PostalRoute[] = [
  {
    id: 'route-moss',
    name: 'Moss Floor Express',
    fromId: 'central-office',
    toId: 'moss-floor',
    chuteId: 'moss-floor',
    courierId: 'courier-01',
    distanceLabel: '42 cm',
    durationLabel: '38 sec',
    capacityMg: 450,
    durationSec: 8,
    pathD: 'M 200 230 C 260 270, 320 330, 420 335',
    description: 'Gentle downhill carpet-moss corridor for bulky matchbox parcels.',
  },
  {
    id: 'route-sill',
    name: 'Window Sill Rail',
    fromId: 'central-office',
    toId: 'window-sill',
    chuteId: 'window-sill',
    courierId: 'courier-02',
    distanceLabel: '58 cm',
    durationLabel: '46 sec',
    capacityMg: 260,
    durationSec: 9.5,
    pathD: 'M 200 230 C 295 190, 415 110, 560 105',
    description: 'Straight brass guide rail running along the sunlit east window.',
  },
  {
    id: 'route-pebble',
    name: 'Pebble Shelf Loop',
    fromId: 'moss-floor',
    toId: 'pebble-shelf',
    chuteId: 'pebble-shelf',
    courierId: 'courier-03',
    distanceLabel: '64 cm',
    durationLabel: '52 sec',
    capacityMg: 340,
    durationSec: 10.5,
    pathD: 'M 420 335 C 520 340, 600 295, 690 255',
    description: 'Cushioned stone path linking the lower depot up to the middle cairn.',
  },
  {
    id: 'route-fern',
    name: 'Fern Canopy Glider',
    fromId: 'central-office',
    toId: 'fern-canopy',
    chuteId: 'fern-canopy',
    courierId: 'courier-04',
    distanceLabel: '37 cm',
    durationLabel: '29 sec',
    capacityMg: 180,
    durationSec: 7.5,
    pathD: 'M 200 230 C 215 150, 265 95, 345 80',
    description: 'Direct upward branch line reserved for lightweight envelopes and vials.',
  },
  {
    id: 'route-annex',
    name: 'Lamp Annex Transfer',
    fromId: 'window-sill',
    toId: 'desk-lamp',
    chuteId: 'window-sill',
    courierId: 'courier-02',
    distanceLabel: '39 cm',
    durationLabel: '31 sec',
    capacityMg: 220,
    durationSec: 8.5,
    pathD: 'M 560 105 C 655 95, 745 120, 820 155',
    description: 'Quiet evening bypass bridging the east window sill and desk lamp annex.',
  },
  {
    id: 'route-return',
    name: 'Return Chute Link',
    fromId: 'pebble-shelf',
    toId: 'desk-lamp',
    chuteId: 'pebble-shelf',
    courierId: 'courier-03',
    distanceLabel: '28 cm',
    durationLabel: '24 sec',
    capacityMg: 300,
    durationSec: 6.5,
    pathD: 'M 690 255 C 745 235, 785 205, 820 155',
    description: 'Short upward transfer returning empty matchboxes to the annex rack.',
  },
];

export const COURIERS: CourierProfile[] = [
  {
    id: 'courier-01',
    code: 'C-01',
    name: 'Roll One',
    routeLabel: 'Moss Floor Express',
    chuteId: 'moss-floor',
    specialtyFormat: 'matchbox',
    maxLoadMg: 450,
    completedCount: 148,
    note: 'Prefers long straight runs and evenly packed kraft matchboxes.',
  },
  {
    id: 'courier-02',
    code: 'C-02',
    name: 'Roll Two',
    routeLabel: 'Window Sill Rail',
    chuteId: 'window-sill',
    specialtyFormat: 'letter',
    maxLoadMg: 260,
    completedCount: 192,
    note: 'Specialist in dry folded notes and urgent sunlit window deliveries.',
  },
  {
    id: 'courier-03',
    code: 'C-03',
    name: 'Roll Three',
    routeLabel: 'Pebble Shelf Loop',
    chuteId: 'pebble-shelf',
    specialtyFormat: 'vial',
    maxLoadMg: 340,
    completedCount: 119,
    note: 'Gentle braking on pebble turns to keep glass dewdrop vials upright.',
  },
  {
    id: 'courier-04',
    code: 'C-04',
    name: 'Roll Four',
    routeLabel: 'Fern Canopy Glider',
    chuteId: 'fern-canopy',
    specialtyFormat: 'tube',
    maxLoadMg: 180,
    completedCount: 164,
    note: 'Fastest lightweight courier for rolled clover blueprints and maps.',
  },
];

export const FORMAT_META: Record<
  ParcelFormat,
  { label: string; dimensions: string; maxRecommendedMg: number }
> = {
  matchbox: { label: 'Matchbox crate', dimensions: '18 × 12 × 6 mm', maxRecommendedMg: 450 },
  letter: { label: 'Folded letter', dimensions: '22 × 14 × 1 mm', maxRecommendedMg: 90 },
  tube: { label: 'Blueprint tube', dimensions: '30 × 5 × 5 mm', maxRecommendedMg: 180 },
  vial: { label: 'Dewdrop vial', dimensions: '14 × 7 × 7 mm', maxRecommendedMg: 220 },
};

export const QUICK_PARCEL_PRESETS: Array<{
  item: string;
  format: ParcelFormat;
  weightMg: number;
  chuteId: ChuteId;
  fragile: boolean;
  keepDry: boolean;
}> = [
  {
    item: 'Half a toasted sesame seed',
    format: 'matchbox',
    weightMg: 64,
    chuteId: 'moss-floor',
    fragile: false,
    keepDry: true,
  },
  {
    item: 'Folded clover street map',
    format: 'tube',
    weightMg: 28,
    chuteId: 'fern-canopy',
    fragile: false,
    keepDry: true,
  },
  {
    item: 'One spare morning dewdrop',
    format: 'vial',
    weightMg: 145,
    chuteId: 'pebble-shelf',
    fragile: true,
    keepDry: false,
  },
  {
    item: 'Polite thank-you slip',
    format: 'letter',
    weightMg: 12,
    chuteId: 'window-sill',
    fragile: false,
    keepDry: true,
  },
];

export const INITIAL_PARCELS: TinyParcel[] = [
  {
    id: 'DTD-006-1042',
    item: 'Two dried poppy seeds (wrapped)',
    format: 'matchbox',
    weightMg: 92,
    sender: 'Under Desk Drawer',
    recipient: 'Moss Floor Depot',
    chuteId: 'moss-floor',
    routeId: 'route-moss',
    courierId: 'courier-01',
    status: 'ready',
    fragile: false,
    keepDry: true,
    postmarkCode: '006-A1',
    history: [
      { stage: 'Logged', location: 'Central Sorting Office', note: 'Weighed on brass balance scale.' },
    ],
  },
  {
    id: 'DTD-006-1043',
    item: 'Miniature fern frond map',
    format: 'tube',
    weightMg: 34,
    sender: 'North Bookshelf',
    recipient: 'Fern Canopy Drop',
    chuteId: 'fern-canopy',
    routeId: 'route-fern',
    courierId: 'courier-04',
    status: 'ready',
    fragile: false,
    keepDry: true,
    postmarkCode: '006-D4',
    history: [
      { stage: 'Logged', location: 'Central Sorting Office', note: 'Tied with single cotton thread.' },
    ],
  },
  {
    id: 'DTD-006-1044',
    item: 'Single clear dewdrop vial',
    format: 'vial',
    weightMg: 158,
    sender: 'Garden Sill Annex',
    recipient: 'Pebble Shelf Post',
    chuteId: 'pebble-shelf',
    routeId: 'route-pebble',
    courierId: 'courier-03',
    status: 'sorted',
    fragile: true,
    keepDry: false,
    postmarkCode: '006-C3',
    history: [
      { stage: 'Logged', location: 'Central Sorting Office', note: 'Cushioned with dry moss fluff.' },
      { stage: 'Sorted', location: 'Chute C3', note: 'Queued for Pebble Shelf Loop.' },
    ],
  },
  {
    id: 'DTD-006-1045',
    item: 'Tiny postcard from the sill',
    format: 'letter',
    weightMg: 14,
    sender: 'East Window Corner',
    recipient: 'Brass Lamp Annex',
    chuteId: 'window-sill',
    routeId: 'route-sill',
    courierId: 'courier-02',
    status: 'transit',
    fragile: false,
    keepDry: true,
    postmarkCode: '006-B2',
    history: [
      { stage: 'Logged', location: 'Central Sorting Office', note: 'Stamped BUGAPP-006 · Free postage.' },
      { stage: 'Sorted', location: 'Chute B2', note: 'Loaded onto Window Sill Rail.' },
      { stage: 'In transit', location: 'Window Sill Rail', note: 'Carried by Roll Two.' },
    ],
  },
  {
    id: 'DTD-006-1046',
    item: 'Polished backup pebble',
    format: 'matchbox',
    weightMg: 240,
    sender: 'Cairn Studio',
    recipient: 'Moss Floor Depot',
    chuteId: 'moss-floor',
    routeId: 'route-moss',
    courierId: 'courier-01',
    status: 'delivered',
    fragile: false,
    keepDry: false,
    postmarkCode: '006-A1',
    history: [
      { stage: 'Logged', location: 'Central Sorting Office', note: 'Heavy matchbox clearance approved.' },
      { stage: 'Sorted', location: 'Chute A1', note: 'Assigned to Roll One.' },
      { stage: 'In transit', location: 'Moss Floor Express', note: 'Descended smoothly to depot.' },
      { stage: 'Delivered', location: 'Moss Floor Depot', note: 'Placed beside welcome leaf.' },
    ],
  },
  {
    id: 'DTD-006-1047',
    item: 'Emergency thyme leaf note',
    format: 'letter',
    weightMg: 19,
    sender: 'Kitchen Herb Pot',
    recipient: 'Window Sill Station',
    chuteId: 'window-sill',
    routeId: 'route-sill',
    courierId: 'courier-02',
    status: 'delivered',
    fragile: true,
    keepDry: true,
    postmarkCode: '006-B2',
    history: [
      { stage: 'Logged', location: 'Central Sorting Office', note: 'Marked dry-transit only.' },
      { stage: 'Sorted', location: 'Chute B2', note: 'Assigned to Roll Two.' },
      { stage: 'In transit', location: 'Window Sill Rail', note: 'Cleared east corner brace.' },
      { stage: 'Delivered', location: 'Window Sill Station', note: 'Signed with microscopic ink dot.' },
    ],
  },
];

export function getChuteById(chuteId: ChuteId) {
  return CHUTES.find((c) => c.id === chuteId) ?? CHUTES[0];
}

export function getRouteById(routeId: string) {
  return ROUTES.find((r) => r.id === routeId) ?? ROUTES[0];
}

export function getCourierById(courierId: string) {
  return COURIERS.find((c) => c.id === courierId) ?? COURIERS[0];
}

export function getStationById(stationId: string) {
  return STATIONS.find((s) => s.id === stationId) ?? STATIONS[0];
}
