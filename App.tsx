
import React, { useState, useEffect } from 'react';
import { View, Flight, Officer, EmergencyEvent } from './types';
import { MOCK_FLIGHTS, MOCK_OFFICERS, MOCK_EMERGENCIES, Icons } from './constants';
import Sidebar from './components/Sidebar';
import StatCard from './components/StatCard';
import { getOperationsInsight } from './services/geminiService';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';

const App: React.FC = () => {
  const [currentView, setView] = useState<View>('dashboard');
  const [flights] = useState<Flight[]>(MOCK_FLIGHTS);
  const [officers] = useState<Officer[]>(MOCK_OFFICERS);
  const [emergencies] = useState<EmergencyEvent[]>(MOCK_EMERGENCIES);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const fetchAIAnalysis = async () => {
    setIsAnalyzing(true);
    const insight = await getOperationsInsight(flights, emergencies);
    setAiInsight(insight);
    setIsAnalyzing(false);
  };

  useEffect(() => {
    if (currentView === 'ai-analysis' && !aiInsight) {
      fetchAIAnalysis();
    }
  }, [currentView]);

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Flights" value={flights.length} trend="4% vs yesterday" trendType="up" icon={<Icons.Flight />} color="bg-blue-600" />
        <StatCard title="Officers On Duty" value={officers.filter(o => o.status === 'On Duty').length} trend="Stable" trendType="neutral" icon={<Icons.Officers />} color="bg-indigo-600" />
        <StatCard title="Active Emergencies" value={emergencies.filter(e => e.status === 'Active').length} trend="Action Required" trendType="down" icon={<Icons.Emergency />} color="bg-red-500" />
        <StatCard title="Avg. Gate Turnaround" value="42m" trend="12% faster" trendType="up" icon={<Icons.Dashboard />} color="bg-emerald-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Icons.Dashboard /> Flight Traffic Trends
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { time: '08:00', count: 4 },
                { time: '10:00', count: 7 },
                { time: '12:00', count: 12 },
                { time: '14:00', count: 15 },
                { time: '16:00', count: 10 },
                { time: '18:00', count: 6 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#2563eb" fill="url(#colorCount)" fillOpacity={1} />
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-red-600">
            <Icons.Emergency /> Active Incidents
          </h3>
          <div className="space-y-4">
            {emergencies.filter(e => e.status === 'Active').map((e) => (
              <div key={e.id} className="p-4 rounded-xl bg-red-50 border border-red-100 animate-pulse">
                <div className="flex justify-between items-start mb-2">
                  <span className="px-2 py-0.5 bg-red-600 text-white text-[10px] rounded-full font-bold uppercase tracking-wider">{e.severity}</span>
                  <span className="text-xs text-red-500">{e.timestamp}</span>
                </div>
                <p className="text-sm font-semibold text-red-900">{e.type}: {e.description}</p>
                <button className="mt-3 text-xs font-bold text-red-600 hover:underline uppercase tracking-tight">Dispatch Units →</button>
              </div>
            ))}
            {emergencies.filter(e => e.status === 'Active').length === 0 && (
              <p className="text-slate-400 text-sm text-center py-8">No active emergencies detected.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderFlights = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Icons.Flight /> Real-time Flight Board
        </h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors">Export CSV</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all">Add Flight</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Flight</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Airline</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Route</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Scheduled</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Gate</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {flights.map((f) => (
              <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-900">{f.flightNumber}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{f.airline}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">{f.origin}</span>
                    <span className="text-slate-300">→</span>
                    <span className="font-semibold text-slate-900">{f.destination}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{f.scheduledTime}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    f.status === 'On Time' ? 'bg-emerald-100 text-emerald-700' :
                    f.status === 'Delayed' ? 'bg-amber-100 text-amber-700' :
                    f.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {f.status}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-900">{f.gate}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">Manage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderOfficers = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in zoom-in-95 duration-500">
      {officers.map((o) => (
        <div key={o.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all">
          <img src={o.avatar} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-100 shadow-sm" alt={o.name} />
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-slate-900 text-lg">{o.name}</h3>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                o.status === 'On Duty' ? 'bg-green-100 text-green-700' :
                o.status === 'On Break' ? 'bg-amber-100 text-amber-700' :
                'bg-slate-100 text-slate-500'
              }`}>
                {o.status}
              </span>
            </div>
            <p className="text-sm text-blue-600 font-semibold">{o.role}</p>
            <div className="mt-3 flex items-center gap-1 text-slate-500 text-xs">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              {o.location}
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-1.5 bg-slate-100 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors">MESSAGE</button>
              <button className="flex-1 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors">ASSIGN</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderAIAnalysis = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-top-4 duration-700">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
            <Icons.AI />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Gemini Ops Intelligence</h2>
            <p className="text-blue-100 text-sm opacity-80">Real-time situational awareness and resource allocation recommendations.</p>
          </div>
        </div>
        <button 
          onClick={fetchAIAnalysis}
          disabled={isAnalyzing}
          className="px-6 py-2 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all disabled:opacity-50 flex items-center gap-2"
        >
          {isAnalyzing ? 'Analyzing System...' : 'Refresh AI Insight'}
        </button>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm prose prose-slate max-w-none">
        {isAnalyzing ? (
          <div className="space-y-4">
            <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-1/2 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-2/3 animate-pulse"></div>
          </div>
        ) : (
          <div className="whitespace-pre-wrap text-slate-700 leading-relaxed font-medium">
            {aiInsight || "Click 'Refresh' to trigger a new operations analysis."}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 capitalize tracking-tight">
              {currentView === 'ai-analysis' ? 'AI Operations Hub' : `${currentView} Control`}
            </h1>
            <p className="text-slate-500 font-medium">Monitoring Airport Terminal 1 Operational Data</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-bold text-slate-700">SYSTEMS OK</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
              <span className="text-sm font-bold text-slate-700">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </header>

        <div className="transition-all duration-300">
          {currentView === 'dashboard' && renderDashboard()}
          {currentView === 'flights' && renderFlights()}
          {currentView === 'officers' && renderOfficers()}
          {currentView === 'emergency' && renderDashboard()} {/* Emergency also shown in dashboard */}
          {currentView === 'ai-analysis' && renderAIAnalysis()}
        </div>
      </main>
    </div>
  );
};

export default App;
