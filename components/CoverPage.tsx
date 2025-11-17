import React from 'react';
import PageLayout from './PageLayout';

interface CoverPageProps {
  grade?: string;
}

const CoverPage: React.FC<CoverPageProps> = ({ grade = '1A1' }) => {
  return (
    <PageLayout className="min-h-[80vh] flex flex-col justify-between font-serif">
      <div className="text-center font-bold text-slate-800 mt-16">
        <h1 className="text-2xl md:text-3xl uppercase tracking-wider mb-2">Sổ theo dõi và đánh giá học sinh</h1>
        <h2 className="text-xl md:text-2xl uppercase mb-2">Cấp Tiểu học</h2>
        <h3 className="text-lg md:text-xl uppercase mb-6">Trường Tiểu học VNAISOFT</h3>
        <div className="space-y-2 text-base md:text-lg font-medium">
            <p>Tỉnh (Thành phố): Thành phố Hồ Chí Minh</p>
            <p>LỚP: {grade}<span className="ml-8">NĂM HỌC: 2025 - 2026</span></p>
        </div>
      </div>
      <div className="flex justify-around items-end mt-16 text-center text-sm md:text-base mb-8">
        <div>
          <p className="font-bold">Giáo viên chủ nhiệm</p>
          <p className="italic mt-1">(Ký, ghi rõ họ tên)</p>
        </div>
        <div>
          <p className="font-bold">Hiệu trưởng</p>
          <p className="italic mt-1">(Ký, ghi rõ họ tên và đóng dấu)</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default CoverPage;