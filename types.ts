
export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  scheduledTime: string;
  status: 'On Time' | 'Delayed' | 'Departed' | 'Arrived' | 'Cancelled';
  gate: string;
}

export interface Officer {
  id: string;
  name: string;
  role: 'Security' | 'Customs' | 'Operations' | 'Emergency' | 'Ground Staff';
  status: 'On Duty' | 'Off Duty' | 'On Break';
  avatar: string;
  location: string;
}

export interface EmergencyEvent {
  id: string;
  type: 'Medical' | 'Security' | 'Fire' | 'Maintenance' | 'Other';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
  timestamp: string;
  status: 'Active' | 'Resolved' | 'Escalated';
}

export type View = 'dashboard' | 'flights' | 'officers' | 'emergency' | 'ai-analysis';
