import { Room } from './room.interface.js';

export const rooms: readonly Room[] = [
  { id: '1', name: 'Living Room', min: 21, max: 24 },
  { id: '2', name: 'Bedroom', min: 18, max: 21 },
  { id: '3', name: 'Kitchen', min: 24, max: 29 },
];

export function findRoomByName(value: string): Room | undefined {
  const roomName = value.trim().toLowerCase();

  return rooms.find((room) => room.name.toLowerCase() === roomName);
}

export function findRoomById(value: string): Room | undefined {
  const sensorId = value.trim();

  return rooms.find((room) => room.id === sensorId);
}

export function randomTemperature(room: Room): number {
  const value = room.min + Math.random() * (room.max - room.min);

  return Math.round(value * 10) / 10;
}
