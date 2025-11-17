import React, { useState } from 'react';
import CoverPage from './CoverPage';
import StudentRosterPage from './StudentRosterPage';
import ParentInfoPage from './ParentInfoPage';
import { SubTab, Student, ParentInfo } from '../types';
import SubTabs from './SubTabs';
import Grade3Sem1ResultsPage from './Grade3Sem1ResultsPage';
import Grade3EndOfYearResultsPage from './Grade3EndOfYearResultsPage';
import Grade3Sem1XmlPage from './Grade3Sem1XmlPage';
import Grade3Sem2XmlPage from './Grade3Sem2XmlPage';

const studentDataGrade3: Student[] = [
    { id: 1, fullName: 'Nguyễn Hoàng An', dob: '15/03/2017', pob: 'TP. HCM', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '123 Đường ABC, Quận 1, TP. HCM' },
    { id: 2, fullName: 'Trần Ngọc Bích', dob: '22/05/2017', pob: 'Hà Nội', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '456 Đường XYZ, Quận 3, TP. HCM' },
    { id: 3, fullName: 'Lê Quang Dũng', dob: '10/07/2017', pob: 'Đà Nẵng', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '789 Đường KLM, Quận 5, TP. HCM' },
    { id: 4, fullName: 'Phạm Thị Mai', dob: '05/09/2017', pob: 'TP. HCM', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '101 Đường DEF, Quận 7, TP. HCM' },
    { id: 5, fullName: 'Hoàng Minh Khôi', dob: '18/11/2017', pob: 'Hải Phòng', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '212 Đường GHI, Quận 9, TP. HCM' },
    { id: 6, fullName: 'Vũ Thu Trang', dob: '29/01/2017', pob: 'Cần Thơ', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '333 Đường JKL, Quận 11, TP. HCM' },
    { id: 7, fullName: 'Đặng Gia Bảo', dob: '14/04/2017', pob: 'TP. HCM', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '444 Đường MNO, Quận Bình Thạnh, TP. HCM' },
    { id: 8, fullName: 'Bùi Phương Anh', dob: '23/06/2017', pob: 'TP. HCM', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '555 Đường PQR, Quận Tân Bình, TP. HCM' },
    { id: 9, fullName: 'Lý Thành Đạt', dob: '08/08/2017', pob: 'Nha Trang', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '666 Đường STU, Quận Phú Nhuận, TP. HCM' },
    { id: 10, fullName: 'Hồ Khánh Linh', dob: '19/10/2017', pob: 'TP. HCM', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '777 Đường VWX, Quận Gò Vấp, TP. HCM' },
];

const parentDataGrade3: ParentInfo[] = [
    { id: 1, fatherInfo: 'Nguyễn Văn Hùng, Kỹ sư, 0912345678', motherInfo: 'Hoàng Thị Lan, Bác sĩ, 0987654321' },
    { id: 2, fatherInfo: 'Trần Minh Tuấn, Giáo viên, 0912345679', motherInfo: 'Lê Thị Hà, Kế toán, 0987654322' },
    { id: 3, fatherInfo: 'Lê Văn Nam, Lập trình viên, 0912345680', motherInfo: 'Nguyễn Thúy Quỳnh, Nhân viên văn phòng, 0987654323' },
    { id: 4, fatherInfo: 'Phạm Đức Thắng, Kiến trúc sư, 0912345681', motherInfo: 'Vũ Thị Kim Chi, Dược sĩ, 0987654324' },
    { id: 5, fatherInfo: 'Hoàng Văn Long, Giám đốc, 0912345682', motherInfo: 'Trần Ngọc Diệp, Nội trợ, 0987654325' },
    { id: 6, fatherInfo: 'Vũ Đình Trọng, Bác sĩ, 0912345683', motherInfo: 'Mai Thị Hương, Y tá, 0987654326' },
    { id: 7, fatherInfo: 'Đặng Quốc Trung, Kinh doanh, 0912345684', motherInfo: 'Phan Thị Thanh, Giáo viên, 0987654327' },
    { id: 8, fatherInfo: 'Bùi Anh Dũng, Công an, 0912345685', motherInfo: 'Lâm Thị Mỹ Lệ, Luật sư, 0987654328' },
    { id: 9, fatherInfo: 'Lý Văn Hùng, Nhà báo, 0912345686', motherInfo: 'Châu Thị Bé, Nhân viên ngân hàng, 0987654329' },
    { id: 10, fatherInfo: 'Hồ Thanh Tùng, Tài xế, 0912345687', motherInfo: 'Đỗ Thảo Vy, Thợ may, 0987654330' },
];


interface Grade3ViewProps {
  activeSubTab: SubTab;
  setActiveSubTab: (subTab: SubTab) => void;
}

const Grade3View: React.FC<Grade3ViewProps> = ({ activeSubTab, setActiveSubTab }) => {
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
                <CoverPage grade="3A1"/>
                <StudentRosterPage students={studentDataGrade3}/>
                <ParentInfoPage parentData={parentDataGrade3}/>
                <Grade3Sem1ResultsPage students={studentDataGrade3} />
              </>
            ) : (
              <Grade3Sem1XmlPage students={studentDataGrade3} />
            )}
          </>
        )}
        {activeSubTab === 'sem2' && 
          <>
            {viewSwitcher}
            {viewMode === 'table' ? (
              <>
                <CoverPage grade="3A1" />
                <StudentRosterPage students={studentDataGrade3} />
                <ParentInfoPage parentData={parentDataGrade3} />
                <Grade3EndOfYearResultsPage students={studentDataGrade3} />
              </>
            ) : (
              <Grade3Sem2XmlPage students={studentDataGrade3} />
            )}
          </>
        }
      </div>
    </div>
  );
};

export default Grade3View;