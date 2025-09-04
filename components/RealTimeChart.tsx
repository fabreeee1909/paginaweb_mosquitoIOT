import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from 'recharts';

interface ChartDataPoint {
  time: string;
  [key: string]: number | string;
}

interface RealTimeChartProps {
  data: ChartDataPoint[];
  title: string;
  dataKey: string;
  stroke: string;
}

const RealTimeChart: React.FC<RealTimeChartProps> = ({ data, title, dataKey, stroke }) => {
  return (
    <div className="bg-slate p-4 sm:p-6 rounded-lg shadow-lg h-80">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
          data={data}
          margin={{ top: 5, right: 20, left: -10, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tick={{ fill: '#94a3b8' }}>
            <Label value="Time of Day" offset={-15} position="insideBottom" fill="#94a3b8" />
          </XAxis>
          <YAxis stroke="#94a3b8" fontSize={12} tick={{ fill: '#94a3b8' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              borderColor: '#334155',
              color: '#cbd5e1'
            }} 
            labelStyle={{ color: '#ffffff' }}
          />
          <Legend wrapperStyle={{ color: '#cbd5e1', paddingTop: '20px' }} />
          <Line 
            type="monotone" 
            dataKey={dataKey} 
            stroke={stroke} 
            strokeWidth={2} 
            dot={false}
            animationDuration={500}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RealTimeChart;