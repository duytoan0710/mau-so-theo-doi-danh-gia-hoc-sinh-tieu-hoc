import React from 'react';
import PageLayout from './PageLayout';
import { Student } from '../types';

export const generateSem2AcademicDataGrade45 = (students: Student[]) => students.map(student => {
    const evaluation = {
        kqgd: 'T', // Tốt
        khenThuongCuoiNam: true,
        khenThuongDotXuat: false,
        chuaLenLop: false,
        ghiChu: ''
    };

    if (student.id === 1 || student.id === 2) {
        evaluation.kqgd = 'XS'; // Xuất sắc
        if (student.id === 2) {
            evaluation.khenThuongDotXuat = true;
            evaluation.ghiChu = 'Đạt giải Nhất cuộc thi kể chuyện';
        }
    } else if (student.id === 4) {
        evaluation.kqgd = 'C'; // Chưa hoàn thành
        evaluation.khenThuongCuoiNam = false;
        evaluation.chuaLenLop = true;
        evaluation.ghiChu = 'Cần rèn luyện thêm môn Toán trong hè';
    } else if (student.id % 5 === 0) { 
        evaluation.kqgd = 'H'; // Hoàn thành
        evaluation.khenThuongCuoiNam = false;
    }

    const grades = {
        midTerm: { // Giữa HK2 Lớp 4, 5
            subjects: { 
                tiengViet: { diem: 9, mucDatDuoc: 'T' }, 
                toan: { diem: 8, mucDatDuoc: 'H' }, 
                ngoaiNgu1: 'T', 
                lichSuDiaLi: 'T', 
                khoaHoc: 'T',
                tinHocCongNghe: 'H', 
                daoDuc: 'T', 
                gdtc: 'T', 
                amNhac: 'T', 
                miThuat: 'H', 
                hdtn: 'T', 
                tiengDanToc: '' 
            },
            qualities: { yeuNuoc: 'T', nhanAi: 'T', chamChi: 'T', trungThuc: 'T', trachNhiem: 'T' },
            competencies: { 
                tuChu: 'T', giaoTiep: 'T', gqvd: 'Đ', ngonNgu: 'T', tinhToan: 'Đ', 
                khoaHoc: 'T', congNghe: 'H', tinHoc: 'H', thamMi: 'Đ', theChat: 'T' 
            },
        },
        endTerm: { // Cuối Năm Học Lớp 4, 5 (Theo Mẫu 9)
            subjects: { 
                tiengViet: { diem: 10, mucDatDuoc: 'T' }, 
                toan: { diem: 9, mucDatDuoc: 'T' }, 
                ngoaiNgu1: { diem: 9, mucDatDuoc: 'T' },
                lichSuDiaLi: { diem: 9, mucDatDuoc: 'T' },
                khoaHoc: { diem: 10, mucDatDuoc: 'T' },
                tinHocCongNghe: { diem: 8, mucDatDuoc: 'H' },
                daoDuc: { mucDatDuoc: 'T' },
                gdtc: { mucDatDuoc: 'T' },
                amNhac: { mucDatDuoc: 'T' },
                miThuat: { mucDatDuoc: 'H' },
                hdtn: { mucDatDuoc: 'T' },
                tiengDanToc: { mucDatDuoc: '' },
            },
            qualities: { yeuNuoc: 'T', nhanAi: 'T', chamChi: 'T', trungThuc: 'T', trachNhiem: 'T' },
            competencies: { 
                tuChu: 'T', giaoTiep: 'T', gqvd: 'T', ngonNgu: 'T', tinhToan: 'T', 
                khoaHoc: 'T', congNghe: 'H', tinHoc: 'H', thamMi: 'T', theChat: 'T' 
            },
            evaluation: evaluation
        }
    };
    
    if (student.id === 4) { // Student who struggled in Sem 1 shows improvement
        grades.midTerm.subjects.toan = { diem: 7, mucDatDuoc: 'H' };
        grades.midTerm.qualities.chamChi = 'Đ';
        grades.endTerm.subjects.toan = { diem: 8, mucDatDuoc: 'H' };
    } else if (student.id === 3) { // Student who was average in Sem 1 excels
        grades.midTerm.subjects.tiengViet = { diem: 9, mucDatDuoc: 'T' };
        grades.midTerm.competencies.giaoTiep = 'T';
        grades.endTerm.subjects.tiengViet = { diem: 9, mucDatDuoc: 'T' };
    }
    return { id: student.id, ...grades };
});

type FullStudentData = Student & ReturnType<typeof generateSem2AcademicDataGrade45>[number];

const QualitiesCompetenciesTableGrade45: React.FC<{ students: FullStudentData[], term: 'midTerm' | 'endTerm' }> = ({ students, term }) => {
    const studentsToRender = students.slice(0, 22);
    const emptyRowsCount = 22 - studentsToRender.length;
    
    return (
        <div className="overflow-x-auto text-[10px] font-serif mt-8">
            <table className="w-full border-collapse border border-slate-400">
                <thead className="bg-slate-100 text-center font-bold align-middle text-[10px]">
                    <tr>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-8">STT</th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-32">
                            HỌ VÀ TÊN
                            <br />
                            HỌC SINH
                        </th>
                        <th colSpan={5} className="border border-slate-300 p-1">Phẩm chất chủ yếu</th>
                        <th colSpan={10} className="border border-slate-300 p-1">Năng lực cốt lõi</th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-24">Ghi chú</th>
                    </tr>
                    <tr>
                        <th rowSpan={2} className="border border-slate-300 p-1">Yêu nước</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Nhân ái</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Chăm chỉ</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Trung thực</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Trách nhiệm</th>
                        <th colSpan={3} className="border border-slate-300 p-1">Năng lực chung</th>
                        <th colSpan={7} className="border border-slate-300 p-1">Năng lực đặc thù</th>
                    </tr>
                    <tr>
                        <th className="border border-slate-300 p-1">Tự chủ và tự học</th>
                        <th className="border border-slate-300 p-1">Giao tiếp và hợp tác</th>
                        <th className="border border-slate-300 p-1">GQVD và sáng tạo</th>
                        <th className="border border-slate-300 p-1">Ngôn ngữ</th>
                        <th className="border border-slate-300 p-1">Tính toán</th>
                        <th className="border border-slate-300 p-1">Khoa học</th>
                        <th className="border border-slate-300 p-1">Công nghệ</th>
                        <th className="border border-slate-300 p-1">Tin học</th>
                        <th className="border border-slate-300 p-1">Thẩm mĩ</th>
                        <th className="border border-slate-300 p-1">Thể chất</th>
                    </tr>
                </thead>
                <tbody className="text-[8px]">
                    {studentsToRender.map((student, index) => {
                        const data = student[term];
                        const qualities = data?.qualities;
                        const competencies = data?.competencies;
                        return (
                            <tr key={student.id} className="h-4 text-center">
                                <td className="border border-slate-300 text-center text-slate-600">{index + 1}</td>
                                <td className="border border-slate-300 text-left pl-2">{student.fullName}</td>
                                <td className="border border-slate-300">{qualities?.yeuNuoc}</td>
                                <td className="border border-slate-300">{qualities?.nhanAi}</td>
                                <td className="border border-slate-300">{qualities?.chamChi}</td>
                                <td className="border border-slate-300">{qualities?.trungThuc}</td>
                                <td className="border border-slate-300">{qualities?.trachNhiem}</td>
                                <td className="border border-slate-300">{competencies?.tuChu}</td>
                                <td className="border border-slate-300">{competencies?.giaoTiep}</td>
                                <td className="border border-slate-300">{competencies?.gqvd}</td>
                                <td className="border border-slate-300">{competencies?.ngonNgu}</td>
                                <td className="border border-slate-300">{competencies?.tinhToan}</td>
                                <td className="border border-slate-300">{competencies?.khoaHoc}</td>
                                <td className="border border-slate-300">{competencies?.congNghe}</td>
                                <td className="border border-slate-300">{competencies?.tinHoc}</td>
                                <td className="border border-slate-300">{competencies?.thamMi}</td>
                                <td className="border border-slate-300">{competencies?.theChat}</td>
                                <td className="border border-slate-300"></td>
                            </tr>
                        )
                    })}
                    {emptyRowsCount > 0 && Array.from({ length: emptyRowsCount }).map((_, i) => (
                        <tr key={`empty-qc-${i}`} className="h-4">
                            <td className="border border-slate-300 text-center text-slate-600">{studentsToRender.length + i + 1}</td>
                            <td className="border border-slate-300"></td>
                            {Array.from({ length: 16 }).map((_, j) => (
                                <td key={j} className="border border-slate-300"></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};

const MidSem2ResultsTableGrade45: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 22);
    const emptyRowsCount = 22 - studentsToRender.length;

    return (
        <PageLayout className="landscape-page">
            <div className='text-right text-xs italic mb-2'>Mẫu 7. Dùng cho lớp 4, 5</div>
            <h2 className="text-center text-lg font-bold uppercase mb-2 font-serif">
                BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ GIÁO DỤC GIỮA HỌC KÌ II
            </h2>
            <div className="text-center font-bold font-serif mb-4">
                <p>NĂM HỌC 2025 - 2026 ......... LỚP: 4A1 ......... TRƯỜNG: Tiểu học VNAISOFT</p>
            </div>
            <div className="overflow-x-auto text-[10px] font-serif">
                <table className="w-full min-w-[1000px] border-collapse border border-slate-400">
                    <thead className="bg-slate-100 text-center font-bold align-middle text-[9px]">
                       <tr>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-8">STT</th>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-32">HỌ VÀ TÊN HỌC SINH</th>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-16">Ngày, tháng, năm sinh</th>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-8">Nữ</th>
                            <th colSpan={14} className="border border-slate-300 p-1">Môn học và hoạt động giáo dục</th>
                        </tr>
                        <tr>
                            <th colSpan={2} className="border border-slate-300 p-1">Tiếng Việt</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Toán</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Ngoại ngữ 1</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Lịch sử và Địa lí</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Khoa học</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Tin học và Công nghệ</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Đạo đức</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Giáo dục thể chất</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Nghệ thuật</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Hoạt động trải nghiệm</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Tiếng dân tộc</th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                            <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                            <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                            <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                            <th className="border border-slate-300 p-1">Âm nhạc</th>
                            <th className="border border-slate-300 p-1">Mĩ thuật</th>
                        </tr>
                    </thead>
                    <tbody className="text-[8px]">
                        {studentsToRender.map((student, index) => {
                            const data = student.midTerm;
                            return (
                                <tr key={student.id} className="h-4 text-center">
                                    <td className="border border-slate-300">{index + 1}</td>
                                    <td className="border border-slate-300 text-left pl-2">{student.fullName}</td>
                                    <td className="border border-slate-300">{student.dob}</td>
                                    <td className="border border-slate-300">{student.gender === 'Nữ' ? 'x' : ''}</td>
                                    <td className="border border-slate-300">{data.subjects.tiengViet.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.tiengViet.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.toan.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.toan.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.ngoaiNgu1}</td>
                                    <td className="border border-slate-300">{data.subjects.lichSuDiaLi}</td>
                                    <td className="border border-slate-300">{data.subjects.khoaHoc}</td>
                                    <td className="border border-slate-300">{data.subjects.tinHocCongNghe}</td>
                                    <td className="border border-slate-300">{data.subjects.daoDuc}</td>
                                    <td className="border border-slate-300">{data.subjects.gdtc}</td>
                                    <td className="border border-slate-300">{data.subjects.amNhac}</td>
                                    <td className="border border-slate-300">{data.subjects.miThuat}</td>
                                    <td className="border border-slate-300">{data.subjects.hdtn}</td>
                                    <td className="border border-slate-300">{data.subjects.tiengDanToc}</td>
                                </tr>
                            )
                        })}
                        {emptyRowsCount > 0 && Array.from({ length: emptyRowsCount }).map((_, i) => (
                            <tr key={`empty-mid-${i}`} className="h-4">
                                <td className="border border-slate-300">{studentsToRender.length + i + 1}</td>
                                <td className="border border-slate-300"></td>
                                <td className="border border-slate-300"></td>
                                <td className="border border-slate-300"></td>
                                {Array.from({ length: 14 }).map((_, j) => (
                                    <td key={j} className="border border-slate-300"></td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <QualitiesCompetenciesTableGrade45 students={students} term="midTerm" />
        </PageLayout>
    );
};

const EndOfYearSubjectsTableGrade45: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 22);
    const emptyRowsCount = 22 - studentsToRender.length;
    return (
        <div className="overflow-x-auto text-[10px] font-serif">
            <table className="w-full min-w-[1000px] border-collapse border border-slate-400">
                <thead className="bg-slate-100 text-center font-bold align-middle text-[9px]">
                    <tr>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-8">STT</th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-32">HỌ VÀ TÊN HỌC SINH</th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-16">Ngày, tháng, năm sinh</th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-8">Nữ</th>
                        <th colSpan={18} className="border border-slate-300 p-1">Môn học và hoạt động giáo dục</th>
                    </tr>
                    <tr>
                        <th colSpan={2} className="border border-slate-300 p-1">Tiếng Việt</th>
                        <th colSpan={2} className="border border-slate-300 p-1">Toán</th>
                        <th colSpan={2} className="border border-slate-300 p-1">Ngoại ngữ 1</th>
                        <th colSpan={2} className="border border-slate-300 p-1">LS-ĐL</th>
                        <th colSpan={2} className="border border-slate-300 p-1">Khoa học</th>
                        <th colSpan={2} className="border border-slate-300 p-1">TH-CN</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Đạo đức</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">GDTC</th>
                        <th colSpan={2} className="border border-slate-300 p-1">Nghệ thuật</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">HĐTN</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Tiếng dân tộc</th>
                    </tr>
                    <tr>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Mức đạt được</th>
                        <th className="border border-slate-300 p-1 font-normal leading-tight">Điểm KTĐK</th>
                        <th className="border border-slate-300 p-1">Âm nhạc</th>
                        <th className="border border-slate-300 p-1">Mĩ thuật</th>
                    </tr>
                </thead>
                <tbody className="text-[8px]">
                    {studentsToRender.map((student, index) => {
                         const subjects = student.endTerm?.subjects;
                         return(
                            <tr key={student.id} className="h-4 text-center">
                                <td className="border border-slate-300 text-center text-slate-600">{index + 1}</td>
                                <td className="border border-slate-300 text-left pl-2">{student.fullName}</td>
                                <td className="border border-slate-300">{student.dob}</td>
                                <td className="border border-slate-300">{student.gender === 'Nữ' ? 'x' : ''}</td>
                                <td className="border border-slate-300">{subjects?.tiengViet?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.tiengViet?.diem}</td>
                                <td className="border border-slate-300">{subjects?.toan?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.toan?.diem}</td>
                                <td className="border border-slate-300">{subjects?.ngoaiNgu1?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.ngoaiNgu1?.diem}</td>
                                <td className="border border-slate-300">{subjects?.lichSuDiaLi?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.lichSuDiaLi?.diem}</td>
                                <td className="border border-slate-300">{subjects?.khoaHoc?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.khoaHoc?.diem}</td>
                                <td className="border border-slate-300">{subjects?.tinHocCongNghe?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.tinHocCongNghe?.diem}</td>
                                <td className="border border-slate-300">{subjects?.daoDuc?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.gdtc?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.amNhac?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.miThuat?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.hdtn?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.tiengDanToc?.mucDatDuoc}</td>
                            </tr>
                         )
                    })}
                     {emptyRowsCount > 0 && Array.from({ length: emptyRowsCount }).map((_, i) => (
                        <tr key={`empty-end-subj-${i}`} className="h-4">
                            <td className="border border-slate-300 text-center text-slate-600">{studentsToRender.length + i + 1}</td>
                            <td className="border border-slate-300"></td>
                            <td className="border border-slate-300"></td>
                            <td className="border border-slate-300"></td>
                             {Array.from({ length: 18 }).map((_, j) => (
                                <td key={j} className="border border-slate-300"></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const EvaluationSummaryTableGrade45: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 22);
    const emptyRowsCount = 22 - studentsToRender.length;
    return (
        <div className="overflow-x-auto text-[10px] font-serif mt-8">
            <table className="w-full min-w-[800px] border-collapse border border-slate-400">
                <thead className="bg-slate-100 text-center font-bold align-middle text-[10px]">
                    <tr>
                        <th rowSpan={2} className="border border-slate-300 p-1 w-8">STT</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 w-32">
                            HỌ VÀ TÊN
                            <br />
                            HỌC SINH
                        </th>
                        <th colSpan={4} className="border border-slate-300 p-1">Đánh giá KQGD</th>
                        <th colSpan={2} className="border border-slate-300 p-1">Khen thưởng</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Chưa được lên lớp</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 w-40">Ghi chú</th>
                    </tr>
                    <tr>
                        <th className="border border-slate-300 p-1 font-normal">Hoàn thành<br/>xuất sắc</th>
                        <th className="border border-slate-300 p-1 font-normal">Hoàn thành<br/>tốt</th>
                        <th className="border border-slate-300 p-1 font-normal">Hoàn thành</th>
                        <th className="border border-slate-300 p-1 font-normal">Chưa hoàn<br/>thành</th>
                        <th className="border border-slate-300 p-1 font-normal">Cuối năm</th>
                        <th className="border border-slate-300 p-1 font-normal">Đột xuất</th>
                    </tr>
                </thead>
                <tbody className="text-[8px]">
                    {studentsToRender.map((student, index) => {
                        const evaluation = student.endTerm?.evaluation;
                        return (
                            <tr key={student.id} className="h-4 text-center">
                                <td className="border border-slate-300 text-center text-slate-600">{index + 1}</td>
                                <td className="border border-slate-300 text-left pl-2">{student.fullName}</td>
                                <td className="border border-slate-300">{evaluation?.kqgd === 'XS' ? 'x' : ''}</td>
                                <td className="border border-slate-300">{evaluation?.kqgd === 'T' ? 'x' : ''}</td>
                                <td className="border border-slate-300">{evaluation?.kqgd === 'H' ? 'x' : ''}</td>
                                <td className="border border-slate-300">{evaluation?.kqgd === 'C' ? 'x' : ''}</td>
                                <td className="border border-slate-300">{evaluation?.khenThuongCuoiNam ? 'x' : ''}</td>
                                <td className="border border-slate-300">{evaluation?.khenThuongDotXuat ? 'x' : ''}</td>
                                <td className="border border-slate-300">{evaluation?.chuaLenLop ? 'x' : ''}</td>
                                <td className="border border-slate-300 text-left px-1">{evaluation?.ghiChu}</td>
                            </tr>
                        )
                    })}
                    {emptyRowsCount > 0 && Array.from({ length: emptyRowsCount }).map((_, i) => (
                        <tr key={`empty-eval-${i}`} className="h-4">
                            <td className="border border-slate-300 text-center text-slate-600">{studentsToRender.length + i + 1}</td>
                            <td className="border border-slate-300"></td>
                            {Array.from({ length: 8 }).map((_, j) => (
                                <td key={j} className="border border-slate-300"></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const EndOfYearResultsTableGrade45: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    return (
        <PageLayout className="landscape-page">
            <div className='text-right text-xs italic mb-2'>Mẫu 9. Dùng cho lớp 4, 5</div>
            <h2 className="text-center text-lg font-bold uppercase mb-2 font-serif">
                BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ GIÁO DỤC CUỐI NĂM HỌC
            </h2>
            <div className="text-center font-bold font-serif mb-4">
                <p>NĂM HỌC 2025 - 2026 ......... LỚP: 4A1 ......... TRƯỜNG: Tiểu học VNAISOFT</p>
            </div>
            
            <EndOfYearSubjectsTableGrade45 students={students} />
            <QualitiesCompetenciesTableGrade45 students={students} term="endTerm" />
            <EvaluationSummaryTableGrade45 students={students} />
        </PageLayout>
    );
};

interface Grade45EndOfYearResultsPageProps {
    students: Student[];
}

const Grade45EndOfYearResultsPage: React.FC<Grade45EndOfYearResultsPageProps> = ({ students }) => {
    
    const sem2AcademicDataGrade45 = generateSem2AcademicDataGrade45(students);
    
    const fullStudentData: FullStudentData[] = students.map(student => ({
        ...student,
        ...(sem2AcademicDataGrade45.find(d => d.id === student.id)!),
    }));

    return (
        <>
            <MidSem2ResultsTableGrade45 students={fullStudentData} />
            <EndOfYearResultsTableGrade45 students={fullStudentData} />
        </>
    );
};

export default Grade45EndOfYearResultsPage;