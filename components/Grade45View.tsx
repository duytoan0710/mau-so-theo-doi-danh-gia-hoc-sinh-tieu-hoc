import React, { useState } from 'react';
import CoverPage from './CoverPage';
import StudentRosterPage from './StudentRosterPage';
import ParentInfoPage from './ParentInfoPage';
import { SubTab, Student, ParentInfo } from '../types';
import SubTabs from './SubTabs';
import Grade45Sem1ResultsPage from './Grade45Sem1ResultsPage';
import Grade45EndOfYearResultsPage from './Grade45EndOfYearResultsPage';
import Grade45Sem1XmlPage from './Grade45Sem1XmlPage';
import Grade45Sem2XmlPage from './Grade45Sem2XmlPage';

const studentDataGrade45: Student[] = [
    { id: 1, fullName: 'Nguyễn Minh Quân', dob: '10/01/2016', pob: 'TP. HCM', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '111 Đường A, Quận 1, TP. HCM' },
    { id: 2, fullName: 'Trần Bảo Châu', dob: '25/02/2016', pob: 'Hà Nội', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '222 Đường B, Quận 2, TP. HCM' },
    { id: 3, fullName: 'Lê Anh Khoa', dob: '12/04/2016', pob: 'Đà Nẵng', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '333 Đường C, Quận 3, TP. HCM' },
    { id: 4, fullName: 'Phạm Ngọc Hà', dob: '30/05/2016', pob: 'Cần Thơ', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '444 Đường D, Quận 4, TP. HCM' },
    { id: 5, fullName: 'Hoàng Tuấn Kiệt', dob: '18/07/2016', pob: 'Hải Phòng', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '555 Đường E, Quận 5, TP. HCM' },
    { id: 6, fullName: 'Vũ Thảo My', dob: '05/09/2016', pob: 'TP. HCM', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '666 Đường F, Quận 6, TP. HCM' },
    { id: 7, fullName: 'Đặng Quang Vinh', dob: '22/10/2016', pob: 'Nghệ An', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '777 Đường G, Quận 7, TP. HCM' },
    { id: 8, fullName: 'Bùi Khánh An', dob: '11/12/2016', pob: 'Bình Dương', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '888 Đường H, Quận 8, TP. HCM' },
    { id: 9, fullName: 'Lý Gia Hân', dob: '03/01/2016', pob: 'TP. HCM', ethnicity: 'Hoa', gender: 'Nữ', priority: 1, address: '999 Đường I, Quận 9, TP. HCM' },
    { id: 10, fullName: 'Hồ Tấn Phát', dob: '19/03/2016', pob: 'Vũng Tàu', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '1010 Đường K, Quận 10, TP. HCM' },
];

const parentDataGrade45: ParentInfo[] = [
    { id: 1, fatherInfo: 'Nguyễn Văn Ba, Bác sĩ, 0901112233', motherInfo: 'Trần Thị Cúc, Kỹ sư, 0902223344' },
    { id: 2, fatherInfo: 'Trần Đức Thắng, Doanh nhân, 0903334455', motherInfo: 'Lê Phương Thảo, Luật sư, 0904445566' },
    { id: 3, fatherInfo: 'Lê Minh Hoàng, Giáo viên, 0905556677', motherInfo: 'Phạm Thị Lan, Y tá, 0906667788' },
    { id: 4, fatherInfo: 'Phạm Tuấn Hùng, Lập trình viên, 0907778899', motherInfo: 'Hoàng Ngọc Bích, Thiết kế đồ họa, 0908889900' },
    { id: 5, fatherInfo: 'Hoàng Văn Nam, Kiến trúc sư, 0909990011', motherInfo: 'Vũ Thị Kim Anh, Kế toán, 0912223344' },
    { id: 6, fatherInfo: 'Vũ Quang Minh, Giám đốc, 0913334455', motherInfo: 'Đặng Thu Trang, Nhân viên ngân hàng, 0914445566' },
    { id: 7, fatherInfo: 'Đặng Anh Tuấn, Kỹ sư cơ khí, 0915556677', motherInfo: 'Bùi Thị Mai, Nội trợ, 0916667788' },
    { id: 8, fatherInfo: 'Bùi Văn Hải, Công an, 0917778899', motherInfo: 'Lý Thùy Dương, Nhân viên văn phòng, 0918889900' },
    { id: 9, fatherInfo: 'Lý Vĩnh Tường, Chủ tiệm vàng, 0919990011', motherInfo: 'Trần Mỹ Lệ, Kinh doanh, 0922223344' },
    { id: 10, fatherInfo: 'Hồ Văn Lực, Tài xế, 0923334455', motherInfo: 'Nguyễn Thanh Tuyền, Buôn bán, 0924445566' },
];

interface Grade45ViewProps {
  activeSubTab: SubTab;
  setActiveSubTab: (subTab: SubTab) => void;
}

const Grade45View: React.FC<Grade45ViewProps> = ({ activeSubTab, setActiveSubTab }) => {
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
                <CoverPage grade="4A1"/>
                <StudentRosterPage students={studentDataGrade45}/>
                <ParentInfoPage parentData={parentDataGrade45}/>
                <Grade45Sem1ResultsPage students={studentDataGrade45} />
              </>
            ) : (
              <Grade45Sem1XmlPage students={studentDataGrade45} />
            )}
          </>
        )}
        {activeSubTab === 'sem2' && (
           <>
            {viewSwitcher}
            {viewMode === 'table' ? (
              <>
                <CoverPage grade="4A1"/>
                <StudentRosterPage students={studentDataGrade45}/>
                <ParentInfoPage parentData={parentDataGrade45}/>
                <Grade45EndOfYearResultsPage students={studentDataGrade45} />
              </>
            ) : (
               <Grade45Sem2XmlPage students={studentDataGrade45} />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Grade45View;