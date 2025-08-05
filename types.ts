
export interface LightState {
  isOn: boolean;
  brightness: number; // 0-100
}

export type Daylight = 'Dark' | 'Dim' | 'Bright';

export interface Room {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  lightState: LightState;
  occupancy: boolean;
  daylight: Daylight;
}

export interface Scene {
    name: string;
    lightState: LightState;
}
