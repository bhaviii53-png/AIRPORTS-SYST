
import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, trendType, icon, color }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-md transition-shadow">
      <div className="flex flex-col">
        <span className="text-slate-500 text-sm font-medium">{title}</span>
        <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
        {trend && (
          <span className={`text-xs mt-2 flex items-center gap-1 font-semibold ${
            trendType === 'up' ? 'text-green-600' : trendType === 'down' ? 'text-red-600' : 'text-slate-500'
          }`}>
            {trendType === 'up' ? '↑' : trendType === 'down' ? '↓' : '•'} {trend}
          </span>
        )}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color} shadow-lg shadow-current/20`}>
        {icon}
      </div>
    </div>
  );
};

export default StatCard;
