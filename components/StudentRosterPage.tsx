import React from 'react';
import PageLayout from './PageLayout';
import { Student } from '../types';

const defaultStudentData: Student[] = [
    { id: 1, fullName: 'Nguyễn Văn Nam', dob: '05/01/2019', pob: '', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '' },
    { id: 2, fullName: 'Trần Vân Lan', dob: '14/02/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 3, fullName: 'Lê Văn Huy', dob: '28/02/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 4, fullName: 'Phạm Văn Linh', dob: '09/03/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 5, fullName: 'Hoàng Văn Tuấn', dob: '21/03/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 6, fullName: 'Huỳnh Văn Hương', dob: '07/04/2019', pob: '', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '' },
    { id: 7, fullName: 'Phan Văn Phúc', dob: '19/04/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 8, fullName: 'Vũ Văn Đạt', dob: '30/05/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 9, fullName: 'Đặng Văn Trang', dob: '12/06/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 10, fullName: 'Bùi Văn Dũng', dob: '25/06/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 11, fullName: 'Đỗ Văn Thảo', dob: '08/07/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 12, fullName: 'Lý Văn Long', dob: '16/08/2019', pob: '', ethnicity: 'Kinh', gender: 'Nam', priority: 1, address: '' },
    { id: 13, fullName: 'Hà Văn Hạnh', dob: '29/08/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 14, fullName: 'Dương Văn Sơn', dob: '11/09/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 15, fullName: 'Võ Văn Mai', dob: '24/09/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 16, fullName: 'Trương Văn Tâm', dob: '06/10/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 17, fullName: 'Cao Văn Vy', dob: '18/11/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 18, fullName: 'Lâm Văn Phong', dob: '27/11/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 19, fullName: 'Ngô Văn Giang', dob: '05/01/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
    { id: 20, fullName: 'Trịnh Văn Khoa', dob: '22/12/2019', pob: '', ethnicity: 'Kinh', gender: 'Nữ', priority: 1, address: '' },
];

interface StudentRosterPageProps {
    students?: Student[];
}

const StudentRosterPage: React.FC<StudentRosterPageProps> = ({ students = defaultStudentData }) => {
  return (
    <PageLayout className="landscape-page">
      <h2 className="text-center text-xl font-bold uppercase mb-6 font-serif">Sơ Yếu Lý Lịch Học Sinh</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] border-collapse border border-slate-400 text-sm">
          <thead className="bg-slate-100">
            <tr className="font-bold text-center">
              <th className="border border-slate-300 p-2">STT<br/>(1)</th>
              <th className="border border-slate-300 p-2">Họ và tên học sinh<br/>(2)</th>
              <th className="border border-slate-300 p-2">Ngày, tháng, năm sinh<br/>(3)</th>
              <th className="border border-slate-300 p-2">Nơi sinh<br/>(4)</th>
              <th className="border border-slate-300 p-2">Dân tộc<br/>(5)</th>
              <th className="border border-slate-300 p-2">Nam/ Nữ<br/>(6)</th>
              <th className="border border-slate-300 p-2">Đối tượng ưu tiên<br/>(8)</th>
              <th className="border border-slate-300 p-2">Địa chỉ gia đình<br/>(9)</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="text-center even:bg-slate-50">
                <td className="border border-slate-300 p-2 text-slate-600">{student.id}</td>
                <td className="border border-slate-300 p-2 text-left">{student.fullName}</td>
                <td className="border border-slate-300 p-2">{student.dob}</td>
                <td className="border border-slate-300 p-2">{student.pob}</td>
                <td className="border border-slate-300 p-2">{student.ethnicity}</td>
                <td className="border border-slate-300 p-2">{student.gender}</td>
                <td className="border border-slate-300 p-2">{student.priority}</td>
                <td className="border border-slate-300 p-2 text-left">{student.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
};

export default StudentRosterPage;