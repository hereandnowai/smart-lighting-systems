import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { RoomCard } from './components/RoomCard';
import { AIPrompt } from './components/AIPrompt';
import { INITIAL_ROOMS } from './constants';
import type { Room, Daylight } from './types';
import { getOptimalLighting } from './services/geminiService';
import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon, BlogIcon } from './components/icons';

const socialLinks = [
    { href: "https://hereandnowai.com/blog", icon: BlogIcon, label: "Blog" },
    { href: "https://www.linkedin.com/company/hereandnowai/", icon: LinkedInIcon, label: "LinkedIn" },
    { href: "https://instagram.com/hereandnow_ai", icon: InstagramIcon, label: "Instagram" },
    { href: "https://github.com/hereandnowai", icon: GitHubIcon, label: "GitHub" },
    { href: "https://x.com/hereandnow_ai", icon: XIcon, label: "X" },
    { href: "https://youtube.com/@hereandnow_ai", icon: YouTubeIcon, label: "YouTube" },
];

export default function App(): React.ReactNode {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(INITIAL_ROOMS[0].id);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpdateRoom = useCallback((updatedRoom: Room) => {
    setRooms(prevRooms =>
      prevRooms.map(room => (room.id === updatedRoom.id ? updatedRoom : room))
    );
  }, []);

  const handleToggleOccupancy = useCallback((roomId: string) => {
    setRooms(prevRooms =>
      prevRooms.map(room => {
        if (room.id === roomId) {
          const newOccupancy = !room.occupancy;
          // Turn off lights automatically if room becomes vacant
          return {
            ...room,
            occupancy: newOccupancy,
            lightState: {
              ...room.lightState,
              isOn: newOccupancy ? room.lightState.isOn : false,
            },
          };
        }
        return room;
      })
    );
  }, []);
  
  const handleDaylightChange = useCallback((roomId: string, daylight: Daylight) => {
      setRooms(prevRooms =>
          prevRooms.map(room =>
              room.id === roomId ? { ...room, daylight } : room
          )
      );
  }, []);

  const handleAIPrompt = useCallback(async (prompt: string) => {
    const selectedRoom = rooms.find(room => room.id === selectedRoomId);
    if (!selectedRoom) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await getOptimalLighting(
        selectedRoom.name,
        selectedRoom.occupancy,
        selectedRoom.daylight,
        prompt
      );
      
      handleUpdateRoom({
        ...selectedRoom,
        lightState: {
          isOn: result.isOn,
          brightness: result.brightness,
        },
      });

    } catch (e) {
      setError(e instanceof Error ? e.message : "An unknown error occurred.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [rooms, selectedRoomId, handleUpdateRoom]);

  const selectedRoom = rooms.find(room => room.id === selectedRoomId);

  return (
    <div className="min-h-screen bg-secondary text-gray-200 selection:bg-primary/30">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <AIPrompt
          onSubmit={handleAIPrompt}
          isLoading={isLoading}
          selectedRoomName={selectedRoom?.name || ''}
        />
        {error && <div className="mt-4 text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</div>}

        <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-300 mb-6">Your Rooms</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rooms.map(room => (
                    <RoomCard
                        key={room.id}
                        room={room}
                        isSelected={room.id === selectedRoomId}
                        onSelect={() => setSelectedRoomId(room.id)}
                        onUpdate={handleUpdateRoom}
                        onToggleOccupancy={() => handleToggleOccupancy(room.id)}
                        onDaylightChange={(daylight) => handleDaylightChange(room.id, daylight)}
                    />
                ))}
            </div>
        </div>
      </main>
      <footer className="mt-12 bg-black/20">
        <div className="container mx-auto px-4 py-8 text-center text-gray-400">
            <p className="text-lg font-semibold text-gray-300 mb-2">HERE AND NOW AI</p>
            <p className="italic text-gray-400 mb-4">“designed with passion for innovation”</p>
            <div className="flex justify-center items-center gap-4 mb-6">
                {socialLinks.map(({href, icon: Icon, label}) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-gray-400 hover:text-primary transition-colors">
                        <Icon className="w-6 h-6"/>
                    </a>
                ))}
            </div>
            <p className="text-sm">&copy; {new Date().getFullYear()} HERE AND NOW AI. All Rights Reserved.</p>
            <p className="text-sm mt-2">Designed by Muni Chandra</p>
        </div>
      </footer>
    </div>
  );
}