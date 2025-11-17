import React from 'react';
import { SubTab } from '../types';

interface SubTabsProps {
  activeSubTab: SubTab;
  setActiveSubTab: (subTab: SubTab) => void;
}

const SubTabs: React.FC<SubTabsProps> = ({ activeSubTab, setActiveSubTab }) => {
  const subTabs: { id: SubTab; label: string }[] = [
    { id: 'sem1', label: 'Cuối học kỳ 1' },
    { id: 'sem2', label: 'Cuối năm học' },
  ];

  return (
    <div className="flex justify-center border-b border-slate-200">
      <nav className="-mb-px flex space-x-8" aria-label="Sub-navigation">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`whitespace-nowrap py-3 px-1 border-b-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-100 ${
              activeSubTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
            aria-current={activeSubTab === tab.id ? 'page' : undefined}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default SubTabs;
