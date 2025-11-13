
export type Role = 'manager' | 'technician';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  role: Role;
  profilePicture: string;
}

export interface Dispenser {
  id: string;
  serialNumber: string;
  cgdName: string;
  locationName: string; // GA
  stationName: string;
  status: 'active' | 'inactive';
}

export type ActivityType =
  | 'Preventive Maintenance'
  | 'Breakdown Maintenance'
  | 'W/M Stamping'
  | 'Commissioning'
  | 'Commercialization';

export type ActivityStatus = 'pending' | 'approved' | 'rejected';

export interface ReplacedPart {
  name: string;
  quantity: number;
}

export interface Activity {
  id: string;
  technicianId: string;
  technicianName: string;
  cgdName: string;
  locationName: string; // GA
  stationName: string;
  serialNumber: string;
  activityType: ActivityType;
  status: ActivityStatus;
  submissionDate: string; // ISO string
  readings: {
    armA: number;
    armB: number;
    totalizer: number;
    fmt: number;
  };
  travelDistance: number;
  partsReplaced: ReplacedPart[];
  photos: string[]; // data URIs
  isNewDispenser: boolean;
}

export interface CGD {
    name: string;
    locations: string[];
}
