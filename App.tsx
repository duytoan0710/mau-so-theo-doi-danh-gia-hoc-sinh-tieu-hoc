import React, { useState } from 'react';
import Tabs from './components/Tabs';
import Grade12View from './components/Grade12View';
import { Tab, SubTab } from './types';
import SubTabs from './components/SubTabs';
import Grade3View from './components/Grade3View';
import Grade45View from './components/Grade45View';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('lop1-2');
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('sem1');

  const handleSetTab = (tab: Tab) => {
    setActiveTab(tab);
    setActiveSubTab('sem1'); // Reset to first sub-tab when changing main tab
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'lop1-2':
        return <Grade12View activeSubTab={activeSubTab} setActiveSubTab={setActiveSubTab} />;
      case 'lop3':
        return <Grade3View activeSubTab={activeSubTab} setActiveSubTab={setActiveSubTab} />;
      case 'lop4-5':
        return <Grade45View activeSubTab={activeSubTab} setActiveSubTab={setActiveSubTab} />;
      default:
        return <Grade12View activeSubTab={activeSubTab} setActiveSubTab={setActiveSubTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-slate-700">Sổ Theo Dõi và Đánh Giá Học Sinh</h1>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        <Tabs activeTab={activeTab} setActiveTab={handleSetTab} />
        <div className="mt-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;