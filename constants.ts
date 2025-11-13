
import { User, Dispenser, Activity, CGD } from './types';

export const USERS: User[] = [
  { id: 'user-1', name: 'Alice Manager', email: 'alice@cng.com', phone: '111-222-3333', location: 'HQ', role: 'manager', profilePicture: 'https://picsum.photos/seed/alice/200' },
  { id: 'user-2', name: 'Bob Technician', email: 'bob@cng.com', phone: '444-555-6666', location: 'Chennai', role: 'technician', profilePicture: 'https://picsum.photos/seed/bob/200' },
  { id: 'user-3', name: 'Charlie Technician', email: 'charlie@cng.com', phone: '777-888-9999', location: 'Mumbai', role: 'technician', profilePicture: 'https://picsum.photos/seed/charlie/200' },
];

export const CGD_DATA: CGD[] = [
    { name: 'Torrent Gas', locations: ['Chennai', 'Pune', 'Jaipur'] },
    { name: 'AG&P Pratham', locations: ['Kanchipuram', 'Jodhpur', 'Mysuru'] },
    { name: 'Indraprastha Gas', locations: ['Delhi', 'Noida', 'Gurugram'] },
    { name: 'Mahanagar Gas', locations: ['Mumbai', 'Thane', 'Navi Mumbai'] },
];

export const DISPENSERS: Dispenser[] = [
  { id: 'disp-1', serialNumber: 'TG-CHN-001', cgdName: 'Torrent Gas', locationName: 'Chennai', stationName: 'OM Service Station', status: 'active' },
  { id: 'disp-2', serialNumber: 'TG-CHN-002', cgdName: 'Torrent Gas', locationName: 'Chennai', stationName: 'OM Service Station', status: 'active' },
  { id: 'disp-3', serialNumber: 'MGL-MUM-051', cgdName: 'Mahanagar Gas', locationName: 'Mumbai', stationName: 'Bharat Petroleum', status: 'active' },
  { id: 'disp-4', serialNumber: 'AGP-KAN-012', cgdName: 'AG&P Pratham', locationName: 'Kanchipuram', stationName: 'HP Fuel Point', status: 'inactive' },
  { id: 'disp-5', serialNumber: 'IGL-DEL-101', cgdName: 'Indraprastha Gas', locationName: 'Delhi', stationName: 'Indian Oil Pump', status: 'active' },
];

export const ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    technicianId: 'user-2',
    technicianName: 'Bob Technician',
    cgdName: 'Torrent Gas',
    locationName: 'Chennai',
    stationName: 'OM Service Station',
    serialNumber: 'TG-CHN-001',
    activityType: 'Preventive Maintenance',
    status: 'pending',
    submissionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    readings: { armA: 12345, armB: 67890, totalizer: 80235, fmt: 54321 },
    travelDistance: 50,
    partsReplaced: [{ name: 'Nozzle O-Ring', quantity: 2 }],
    photos: ['https://picsum.photos/seed/act1/400/300', 'https://picsum.photos/seed/act1-2/400/300'],
    isNewDispenser: false,
  },
  {
    id: 'act-2',
    technicianId: 'user-3',
    technicianName: 'Charlie Technician',
    cgdName: 'Mahanagar Gas',
    locationName: 'Mumbai',
    stationName: 'Bharat Petroleum',
    serialNumber: 'MGL-MUM-051',
    activityType: 'Breakdown Maintenance',
    status: 'approved',
    submissionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    readings: { armA: 9876, armB: 5432, totalizer: 15308, fmt: 12345 },
    travelDistance: 25,
    partsReplaced: [{ name: 'Hose Pipe', quantity: 1 }, { name: 'Solenoid Valve', quantity: 1 }],
    photos: ['https://picsum.photos/seed/act2/400/300'],
    isNewDispenser: false,
  },
  {
    id: 'act-3',
    technicianId: 'user-2',
    technicianName: 'Bob Technician',
    cgdName: 'Torrent Gas',
    locationName: 'Chennai',
    stationName: 'New Site Alpha',
    serialNumber: 'TG-CHN-NEW-01',
    activityType: 'Commissioning',
    status: 'pending',
    submissionDate: new Date().toISOString(),
    readings: { armA: 0, armB: 0, totalizer: 0, fmt: 0 },
    travelDistance: 70,
    partsReplaced: [],
    photos: ['https://picsum.photos/seed/act3-1/400/300', 'https://picsum.photos/seed/act3-2/400/300', 'https://picsum.photos/seed/act3-3/400/300'],
    isNewDispenser: true,
  },
   {
    id: 'act-4',
    technicianId: 'user-3',
    technicianName: 'Charlie Technician',
    cgdName: 'AG&P Pratham',
    locationName: 'Jodhpur',
    stationName: 'Desert Fuel Stop',
    serialNumber: 'AGP-JOD-005',
    activityType: 'W/M Stamping',
    status: 'rejected',
    submissionDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    readings: { armA: 5555, armB: 4444, totalizer: 9999, fmt: 8888 },
    travelDistance: 15,
    partsReplaced: [],
    photos: ['https://picsum.photos/seed/act4/400/300'],
    isNewDispenser: false,
  },
];
