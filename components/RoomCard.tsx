import React from 'react';
import type { Room, Daylight } from '../types';
import { SCENES } from '../constants';
import { SunIcon, MoonIcon, UserIcon, NoUserIcon, DimIcon } from './icons';

interface RoomCardProps {
  room: Room;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (room: Room) => void;
  onToggleOccupancy: () => void;
  onDaylightChange: (daylight: Daylight) => void;
}

const daylightOptions: { value: Daylight, icon: React.ComponentType<{className?: string}> }[] = [
    { value: 'Dark', icon: MoonIcon },
    { value: 'Dim', icon: DimIcon },
    { value: 'Bright', icon: SunIcon },
];

export const RoomCard: React.FC<RoomCardProps> = ({ room, isSelected, onSelect, onUpdate, onToggleOccupancy, onDaylightChange }) => {
  const { name, icon: Icon, lightState, occupancy, daylight } = room;

  const handleBrightnessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newBrightness = Number(e.target.value);
    onUpdate({
      ...room,
      lightState: {
        ...lightState,
        brightness: newBrightness,
        isOn: newBrightness > 0,
      },
    });
  };
  
  const handleToggleLight = () => {
    const newIsOn = !lightState.isOn;
    onUpdate({
        ...room,
        lightState: {
            isOn: newIsOn,
            brightness: newIsOn ? (lightState.brightness > 0 ? lightState.brightness : 50) : 0
        }
    })
  }

  const handleSceneClick = (sceneState: { isOn: boolean; brightness: number }) => {
    onUpdate({ ...room, lightState: sceneState });
  };

  const cardClasses = `
    bg-gray-800 rounded-2xl p-6 transition-all duration-300 ease-in-out transform hover:-translate-y-1
    border ${isSelected ? 'border-primary ring-4 ring-primary/20' : 'border-gray-700 hover:border-gray-600'}
    shadow-lg shadow-black/30 flex flex-col
  `;
  
  const lightGlowStyle: React.CSSProperties = lightState.isOn ? {
    boxShadow: `0 0 15px rgba(255, 223, 0, ${lightState.brightness / 250}), 0 0 30px rgba(255, 223, 0, ${lightState.brightness / 500})`,
  } : {};

  return (
    <div className={cardClasses} onClick={onSelect} style={lightGlowStyle}>
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <div className="bg-gray-700/50 p-3 rounded-lg"><Icon className="w-6 h-6 text-primary" /></div>
          <div>
            <h3 className="text-xl font-bold text-gray-100">{name}</h3>
            <p className={`text-sm font-medium ${lightState.isOn ? 'text-primary' : 'text-gray-400'}`}>
              {lightState.isOn ? `On - ${lightState.brightness}%` : 'Off'}
            </p>
          </div>
        </div>
        <button 
            onClick={(e) => { e.stopPropagation(); handleToggleLight(); }}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${lightState.isOn ? 'bg-primary' : 'bg-gray-700'}`}
            aria-label={`Turn ${name} light ${lightState.isOn ? 'off' : 'on'}`}
            >
            <div className={`w-5 h-5 rounded-full transition-colors ${lightState.isOn ? 'bg-yellow-200' : 'bg-gray-500'}`}></div>
        </button>
      </div>

      {/* Main Controls */}
      <div className="flex-grow space-y-6">
        {/* Brightness Slider */}
        <div>
          <label htmlFor={`brightness-${room.id}`} className="text-sm font-medium text-gray-400 mb-2 block">Brightness</label>
          <input
            id={`brightness-${room.id}`}
            type="range"
            min="0"
            max="100"
            value={lightState.brightness}
            onChange={handleBrightnessChange}
            onClick={(e) => e.stopPropagation()}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        {/* Scenes */}
        <div>
            <label className="text-sm font-medium text-gray-400 mb-2 block">Scenes</label>
            <div className="flex flex-wrap gap-2">
                {SCENES.map(scene => (
                    <button key={scene.name} onClick={(e) => { e.stopPropagation(); handleSceneClick(scene.lightState); }} className="px-3 py-1.5 text-sm font-medium bg-gray-700/80 text-gray-300 rounded-md hover:bg-gray-600 transition-colors">
                        {scene.name}
                    </button>
                ))}
            </div>
        </div>
      </div>
      
      {/* Status Footer */}
      <div className="mt-6 pt-4 border-t border-gray-700/50 flex justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          <p className="font-medium text-gray-400">Status:</p>
          <button onClick={(e) => { e.stopPropagation(); onToggleOccupancy(); }} className="flex items-center gap-1.5 bg-gray-700/80 px-2.5 py-1 rounded-full text-gray-300 hover:bg-gray-600 transition">
            {occupancy ? <UserIcon className="w-4 h-4 text-green-400"/> : <NoUserIcon className="w-4 h-4 text-red-400"/>}
            <span>{occupancy ? 'Occupied' : 'Vacant'}</span>
          </button>
        </div>
        <div className="flex items-center gap-1 bg-gray-700/80 p-1 rounded-full">
            {daylightOptions.map(({value, icon: DayIcon}) => (
                <button key={value} onClick={(e) => { e.stopPropagation(); onDaylightChange(value); }} 
                    className={`p-1.5 rounded-full transition-colors ${daylight === value ? 'bg-primary text-secondary' : 'text-gray-400 hover:bg-gray-600'}`}
                    aria-label={`Set daylight to ${value}`}>
                    <DayIcon className="w-4 h-4"/>
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};