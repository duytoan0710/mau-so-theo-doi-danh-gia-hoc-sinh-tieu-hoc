import React from 'react';
import { Tab } from '../types';

interface TabsProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'lop1-2', label: 'LỚP 1, 2' },
    { id: 'lop3', label: 'LỚP 3' },
    { id: 'lop4-5', label: 'LỚP 4, 5' },
  ];

  return (
    <div className="flex justify-center">
      <div className="p-1 bg-slate-200/70 rounded-lg">
        <nav className="flex space-x-1" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-md py-2 px-4 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-100 ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow'
                  : 'text-slate-600 hover:bg-white/60 hover:text-blue-600'
              }`}
              aria-current={activeTab === tab.id ? 'page' : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Tabs;
