import React, { useState } from 'react';
import CoverPage from './CoverPage';
import StudentRosterPage from './StudentRosterPage';
import ParentInfoPage from './ParentInfoPage';
import AcademicResultsPage from './AcademicResultsPage';
import { SubTab } from '../types';
import SubTabs from './SubTabs';
import EndOfYearResultsPage from './EndOfYearResultsPage';
import Grade12Sem1XmlPage from './Grade12Sem1XmlPage';
import Grade12Sem2XmlPage from './Grade12Sem2XmlPage';

interface Grade12ViewProps {
  activeSubTab: SubTab;
  setActiveSubTab: (subTab: SubTab) => void;
}

const Grade12View: React.FC<Grade12ViewProps> = ({ activeSubTab, setActiveSubTab }) => {
  const [viewMode, setViewMode] = useState<'table' | 'xml'>('table');

  const viewSwitcher = (
    <div className="flex justify-end items-center mb-4 print:hidden">
      <div className="p-1 bg-slate-200/70 rounded-lg flex space-x-1">
        <button
          onClick={() => setViewMode('table')}
          className={`whitespace-nowrap rounded-md py-2 px-4 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-100 ${
            viewMode === 'table'
              ? 'bg-white text-blue-600 shadow'
              : 'text-slate-600 hover:bg-white/60 hover:text-blue-600'
          }`}
        >
          Xem Bảng
        </button>
        <button
          onClick={() => setViewMode('xml')}
           className={`whitespace-nowrap rounded-md py-2 px-4 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-100 ${
            viewMode === 'xml'
              ? 'bg-white text-blue-600 shadow'
              : 'text-slate-600 hover:bg-white/60 hover:text-blue-600'
          }`}
        >
          Xem XML
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <SubTabs activeSubTab={activeSubTab} setActiveSubTab={setActiveSubTab} />
      
      <div className="mt-6">
        {activeSubTab === 'sem1' && (
          <>
            {viewSwitcher}
            {viewMode === 'table' ? (
              <>
                <CoverPage />
                <StudentRosterPage />
                <ParentInfoPage />
                <AcademicResultsPage />
              </>
            ) : (
              <Grade12Sem1XmlPage />
            )}
          </>
        )}
        {activeSubTab === 'sem2' && 
          <>
            {viewSwitcher}
            {viewMode === 'table' ? (
               <>
                <CoverPage />
                <StudentRosterPage />
                <ParentInfoPage />
                <EndOfYearResultsPage />
              </>
            ) : (
              <Grade12Sem2XmlPage />
            )}
          </>
        }
      </div>
    </div>
  );
};

export default Grade12View;
