
import React from 'react';
import { Flight, Officer, EmergencyEvent } from './types';

export const MOCK_FLIGHTS: Flight[] = [
  { id: '1', flightNumber: 'AA123', airline: 'American Airlines', origin: 'JFK', destination: 'LHR', scheduledTime: '14:30', status: 'On Time', gate: 'B12' },
  { id: '2', flightNumber: 'DL456', airline: 'Delta', origin: 'ATL', destination: 'CDG', scheduledTime: '15:15', status: 'Delayed', gate: 'A04' },
  { id: '3', flightNumber: 'BA789', airline: 'British Airways', origin: 'LHR', destination: 'JFK', scheduledTime: '16:00', status: 'Arrived', gate: 'C22' },
  { id: '4', flightNumber: 'UA101', airline: 'United', origin: 'SFO', destination: 'HND', scheduledTime: '17:45', status: 'On Time', gate: 'D01' },
  { id: '5', flightNumber: 'AF202', airline: 'Air France', origin: 'CDG', destination: 'DXB', scheduledTime: '18:30', status: 'Cancelled', gate: 'B08' },
];

export const MOCK_OFFICERS: Officer[] = [
  { id: '1', name: 'John Miller', role: 'Operations', status: 'On Duty', avatar: 'https://picsum.photos/seed/john/200', location: 'Control Tower' },
  { id: '2', name: 'Sarah Chen', role: 'Security', status: 'On Duty', avatar: 'https://picsum.photos/seed/sarah/200', location: 'Gate A' },
  { id: '3', name: 'Robert Wilson', role: 'Emergency', status: 'On Break', avatar: 'https://picsum.photos/seed/robert/200', location: 'Medical Bay' },
  { id: '4', name: 'Elena Rodriguez', role: 'Customs', status: 'Off Duty', avatar: 'https://picsum.photos/seed/elena/200', location: 'Home' },
  { id: '5', name: 'David Kim', role: 'Ground Staff', status: 'On Duty', avatar: 'https://picsum.photos/seed/david/200', location: 'Runway 2' },
];

export const MOCK_EMERGENCIES: EmergencyEvent[] = [
  { id: '1', type: 'Medical', severity: 'High', description: 'Passenger collapsed at Gate B12.', timestamp: '14:05', status: 'Active' },
  { id: '2', type: 'Security', severity: 'Medium', description: 'Unattended baggage reported in Terminal 1.', timestamp: '13:45', status: 'Resolved' },
  { id: '3', type: 'Fire', severity: 'Critical', description: 'Smoke detected in Electrical Room 4B.', timestamp: '14:20', status: 'Active' },
];

export const Icons = {
  Dashboard: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>,
  Flight: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>,
  Officers: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Emergency: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  AI: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v10"/><path d="M18.4 4.6a10 10 0 1 1-12.8 0"/><path d="m12 12 5 3"/></svg>,
};
