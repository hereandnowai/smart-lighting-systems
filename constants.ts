
import type { Room, Scene } from './types';
import { BedIcon, LivingRoomIcon, KitchenIcon, OfficeIcon, BathroomIcon, DiningIcon } from './components/icons';

export const INITIAL_ROOMS: Room[] = [
  {
    id: 'lr-1',
    name: 'Living Room',
    icon: LivingRoomIcon,
    lightState: { isOn: true, brightness: 75 },
    occupancy: true,
    daylight: 'Dim',
  },
  {
    id: 'br-1',
    name: 'Bedroom',
    icon: BedIcon,
    lightState: { isOn: false, brightness: 0 },
    occupancy: false,
    daylight: 'Dark',
  },
  {
    id: 'kt-1',
    name: 'Kitchen',
    icon: KitchenIcon,
    lightState: { isOn: true, brightness: 90 },
    occupancy: true,
    daylight: 'Bright',
  },
  {
    id: 'of-1',
    name: 'Office',
    icon: OfficeIcon,
    lightState: { isOn: false, brightness: 0 },
    occupancy: false,
    daylight: 'Bright',
  },
    {
    id: 'ba-1',
    name: 'Bathroom',
    icon: BathroomIcon,
    lightState: { isOn: false, brightness: 0 },
    occupancy: false,
    daylight: 'Dim',
  },
    {
    id: 'dr-1',
    name: 'Dining Room',
    icon: DiningIcon,
    lightState: { isOn: false, brightness: 0 },
    occupancy: true,
    daylight: 'Dim',
  },
];

export const SCENES: Scene[] = [
    { name: 'Relax', lightState: { isOn: true, brightness: 40 } },
    { name: 'Read', lightState: { isOn: true, brightness: 85 } },
    { name: 'Movie', lightState: { isOn: true, brightness: 15 } },
    { name: 'Energize', lightState: { isOn: true, brightness: 100 } },
    { name: 'Off', lightState: { isOn: false, brightness: 0 } },
];
