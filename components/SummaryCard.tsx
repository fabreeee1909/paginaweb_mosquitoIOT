import React, { useState, useEffect } from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  isHighlightable?: boolean;
  lastUpdateTime?: number | null;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, unit, icon, isHighlightable, lastUpdateTime }) => {
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (isHighlightable && lastUpdateTime) {
      setHighlight(true);
      const timer = setTimeout(() => setHighlight(false), 500); // Highlight for 500ms
      return () => clearTimeout(timer);
    }
  }, [lastUpdateTime, isHighlightable]);

  const highlightClasses = highlight ? 'bg-light-slate scale-105' : 'hover:scale-105';

  return (
    <div className={`bg-slate rounded-lg p-5 shadow-lg flex items-center space-x-4 transition-all duration-300 ease-in-out transform ${highlightClasses}`}>
      <div className="flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-400 font-medium">{title}</p>
        <p className="text-2xl font-bold text-white">
          {value} <span className="text-lg font-medium text-slate-300">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default SummaryCard;