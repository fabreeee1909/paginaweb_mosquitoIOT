
import React from 'react';

interface InsectCounterProps {
  name: string;
  count: number;
  colorClass: string;
}

const InsectCounter: React.FC<InsectCounterProps> = ({ name, count, colorClass }) => {
  return (
    <div className={`bg-gradient-to-br ${colorClass} p-6 rounded-lg shadow-xl text-white flex flex-col items-center justify-center text-center`}>
      <p className="text-5xl font-extrabold tracking-tighter">{count}</p>
      <p className="text-xl font-semibold uppercase tracking-wider mt-1">{name}</p>
    </div>
  );
};

export default InsectCounter;
