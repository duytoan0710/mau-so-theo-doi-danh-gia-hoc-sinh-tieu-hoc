import React from 'react';
import PageLayout from './PageLayout';
import { ParentInfo } from '../types';

const defaultParentData: ParentInfo[] = [
    { id: 1, fatherInfo: 'Nguyễn Văn Thành, Kỹ sư phần mềm, 0800657846', motherInfo: 'Nguyễn Thị Hồng, Giáo viên, 0901234567' },
    { id: 2, fatherInfo: 'Trần Văn Khánh, Luật sư, 0801042944', motherInfo: 'Trần Thị Thu, Bác sĩ, 0902345678' },
    { id: 3, fatherInfo: 'Lê Văn Trường, Bác sĩ, 0801494754', motherInfo: 'Lê Thị Mai, Y tá, 0903456789' },
    { id: 4, fatherInfo: 'Phạm Văn Kiệt, Giáo viên, 0802531444', motherInfo: 'Phạm Thị Lan, Điều dưỡng, 0904567890' },
    { id: 5, fatherInfo: 'Hoàng Văn Duy, Kỹ sư xây dựng, 0803106536', motherInfo: 'Hoàng Thị Ngọc, Dược sĩ, 0905678901' },
    { id: 6, fatherInfo: 'Huỳnh Văn Đạt, Lập trình viên, 0803482885', motherInfo: 'Huỳnh Thị Phương, Luật sư, 0906789012' },
    { id: 7, fatherInfo: 'Phan Văn Toàn, Nhà báo, 0803772854', motherInfo: 'Phan Thị Thảo, Nhân viên kế toán, 0907890123' },
    { id: 8, fatherInfo: 'Vũ Văn Lâm, Kỹ thuật viên IT, 0803971322', motherInfo: 'Vũ Thị Hoa, Nhân viên ngân hàng, 0908901234' },
    { id: 9, fatherInfo: 'Đặng Văn Hiếu, Quản lý dự án, 0804521044', motherInfo: 'Đặng Thị Hạnh, Nhân viên hành chính, 0909012345' },
    { id: 10, fatherInfo: 'Bùi Văn Quang, Kiến trúc sư, 0804710817', motherInfo: 'Bùi Thị Hường, Nhân viên nhân sự, 0901122334' },
    { id: 11, fatherInfo: 'Đỗ Văn Lợi, Nhân viên ngân hàng, 0804823977', motherInfo: 'Đỗ Thị Bích, Nhân viên marketing, 0902233445' },
    { id: 12, fatherInfo: 'Lý Văn Khang, Nhà thiết kế đồ họa, 0804837902', motherInfo: 'Lý Thị Vân, Chuyên viên PR, 0903344556' },
    { id: 13, fatherInfo: 'Hà Văn Nghĩa, Phi công, 0804897734', motherInfo: 'Hà Thị Yến, Chuyên viên truyền thông, 0904455667' },
    { id: 14, fatherInfo: 'Dương Văn Hùng, Doanh nhân, 0804983576', motherInfo: 'Dương Thị Trang, Nhân viên bán hàng, 0905566778' },
    { id: 15, fatherInfo: 'Võ Văn Bình, Nhiếp ảnh gia, 0805146321', motherInfo: 'Võ Thị Nhung, Nhân viên thu ngân, 0906677889' },
    { id: 16, fatherInfo: 'Trương Văn Thịnh, Công an, 0805392460', motherInfo: 'Trương Thị Thanh, Nhân viên lễ tân, 0907788990' },
    { id: 17, fatherInfo: 'Cao Văn Cường, Bộ đội, 0805439871', motherInfo: 'Cao Thị Hồng, Quản lý khách sạn, 0908899001' },
    { id: 18, fatherInfo: 'Lâm Văn Vũ, Thợ điện, 0805486350', motherInfo: 'Lâm Thị Tuyết, Quản lý nhà hàng, 0909900112' },
    { id: 19, fatherInfo: 'Ngô Văn Thái, Thợ cơ khí, 0805632778', motherInfo: 'Ngô Thị Đào, Phục vụ, 0901011122' },
    { id: 20, fatherInfo: 'Trịnh Văn Phong, Kỹ sư ô tô, 0805705412', motherInfo: 'Trịnh Thị Oanh, Đầu bếp, 0902122233' },
];

const processParentInfo = (info: string) => {
    const lastCommaIndex = info.lastIndexOf(',');
    if (lastCommaIndex === -1) {
      return { nameAndJob: info, phone: '' };
    }
    const nameAndJob = info.substring(0, lastCommaIndex).trim();
    const phone = info.substring(lastCommaIndex + 1).trim();
    return { nameAndJob, phone };
  };

interface ParentInfoPageProps {
    parentData?: ParentInfo[];
}

const ParentInfoPage: React.FC<ParentInfoPageProps> = ({ parentData = defaultParentData }) => {
  return (
    <PageLayout className="landscape-page">
      <h2 className="text-center text-xl font-bold uppercase mb-6 font-serif">Thông Tin Cha Mẹ Hoặc Người Giám Hộ</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] border-collapse border border-slate-400 text-sm">
          <thead className="bg-slate-100">
            <tr className="font-bold text-center">
              <th className="border border-slate-300 p-2 w-12">STT</th>
              <th className="border border-slate-300 p-2">Họ và tên cha, nghề nghiệp, điện thoại<br/>(hoặc người giám hộ) (10)</th>
              <th className="border border-slate-300 p-2">Họ và tên mẹ, nghề nghiệp, điện thoại<br/>(hoặc người giám hộ) (11)</th>
              <th className="border border-slate-300 p-2">Những thay đổi cần chú ý trong năm học<br/>(gia đình, sức khỏe, nơi ở...) (12)</th>
            </tr>
          </thead>
          <tbody>
            {parentData.map((parent) => {
              const father = processParentInfo(parent.fatherInfo);
              const mother = processParentInfo(parent.motherInfo);
              return (
                <tr key={parent.id} className="even:bg-slate-50">
                  <td className="border border-slate-300 p-2 text-slate-600 text-center">{parent.id}</td>
                  <td className="border border-slate-300 p-2">
                    <div className="flex justify-between">
                        <span>{father.nameAndJob}</span>
                        <span>{father.phone}</span>
                    </div>
                  </td>
                  <td className="border border-slate-300 p-2">
                     <div className="flex justify-between">
                        <span>{mother.nameAndJob}</span>
                        <span>{mother.phone}</span>
                    </div>
                  </td>
                  <td className="border border-slate-300 p-2"></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
};

export default ParentInfoPage;