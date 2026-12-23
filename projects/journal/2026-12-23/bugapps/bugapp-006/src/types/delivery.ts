export type ParcelFormat = 'matchbox' | 'letter' | 'tube' | 'vial';

export type ParcelStatus = 'ready' | 'sorted' | 'transit' | 'delivered';

export type ChuteId = 'moss-floor' | 'window-sill' | 'pebble-shelf' | 'fern-canopy';

export interface ParcelEvent {
  stage: string;
  location: string;
  note: string;
}

export interface TinyParcel {
  id: string;
  item: string;
  format: ParcelFormat;
  weightMg: number;
  sender: string;
  recipient: string;
  chuteId: ChuteId;
  routeId: string;
  courierId: string;
  status: ParcelStatus;
  fragile: boolean;
  keepDry: boolean;
  postmarkCode: string;
  history: ParcelEvent[];
}

export interface PostalStation {
  id: string;
  name: string;
  shortLabel: string;
  chuteId?: ChuteId;
  x: number;
  y: number;
  elevation: string;
  description: string;
}

export interface PostalRoute {
  id: string;
  name: string;
  fromId: string;
  toId: string;
  chuteId: ChuteId;
  courierId: string;
  distanceLabel: string;
  durationLabel: string;
  capacityMg: number;
  pathD: string;
  durationSec: number;
  description: string;
}

export interface CourierProfile {
  id: string;
  code: string;
  name: string;
  routeLabel: string;
  chuteId: ChuteId;
  specialtyFormat: ParcelFormat;
  maxLoadMg: number;
  completedCount: number;
  note: string;
}
