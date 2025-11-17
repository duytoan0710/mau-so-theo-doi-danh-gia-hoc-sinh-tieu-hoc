import React from 'react';
import PageLayout from './PageLayout';
import { Student } from '../types';

interface Grade45Sem1ResultsPageProps {
    students: Student[];
}

// FIX: Export function to be used in other files.
export const generateAcademicDataGrade45 = (students: Student[]) => students.map(student => {
    const grades = {
        midTerm: { // Giữa HK1 Lớp 4, 5
            subjects: { 
                tiengViet: { diem: 9, mucDatDuoc: 'T' }, 
                toan: { diem: 9, mucDatDuoc: 'T' }, 
                ngoaiNgu1: 'H', 
                lichSuDiaLi: 'T', 
                khoaHoc: 'T',
                tinHocCongNghe: 'T', 
                daoDuc: 'T', 
                gdtc: 'H', 
                amNhac: 'T', 
                miThuat: 'H', 
                hdtn: 'T', 
                tiengDanToc: '' 
            },
            qualities: { yeuNuoc: 'T', nhanAi: 'T', chamChi: 'Đ', trungThuc: 'T', trachNhiem: 'Đ' },
            competencies: { 
                tuChu: 'T', giaoTiep: 'Đ', gqvd: 'Đ', ngonNgu: 'T', tinhToan: 'T', 
                khoaHoc: 'T', congNghe: 'T', tinHoc: 'T', thamMi: 'Đ', theChat: 'Đ' 
            },
        },
        endTerm: { // Cuối HK1 Lớp 4, 5
            subjects: { 
                tiengViet: { diem: 9, mucDatDuoc: 'T' }, 
                toan: { diem: 10, mucDatDuoc: 'T' }, 
                ngoaiNgu1: { diem: 9, mucDatDuoc: 'T' },
                lichSuDiaLi: { diem: 9, mucDatDuoc: 'T' },
                khoaHoc: { diem: 8, mucDatDuoc: 'H' },
                tinHocCongNghe: { diem: 8, mucDatDuoc: 'H' },
                daoDuc: { mucDatDuoc: 'T' },
                gdtc: { mucDatDuoc: 'T' },
                amNhac: { mucDatDuoc: 'T' },
                miThuat: { mucDatDuoc: 'T' },
                hdtn: { mucDatDuoc: 'T' },
                tiengDanToc: { mucDatDuoc: '' },
            },
            qualities: { yeuNuoc: 'T', nhanAi: 'T', chamChi: 'T', trungThuc: 'T', trachNhiem: 'T' },
            competencies: { 
                tuChu: 'T', giaoTiep: 'T', gqvd: 'T', ngonNgu: 'T', tinhToan: 'T', 
                khoaHoc: 'T', congNghe: 'T', tinHoc: 'T', thamMi: 'T', theChat: 'T' 
            },
        }
    };
    if (student.id % 4 === 0) { 
        grades.midTerm.subjects.toan = { diem: 6, mucDatDuoc: 'H' };
        grades.midTerm.qualities.chamChi = 'C';
        grades.endTerm.subjects.toan = { diem: 7, mucDatDuoc: 'H' };
        grades.endTerm.qualities.chamChi = 'Đ';
        grades.endTerm.subjects.tinHocCongNghe = { diem: 7, mucDatDuoc: 'H' };
    } else if (student.id % 3 === 0) { 
        grades.midTerm.subjects.tiengViet = { diem: 7, mucDatDuoc: 'H' };
        grades.midTerm.competencies.giaoTiep = 'C';
        grades.endTerm.subjects.tiengViet = { diem: 8, mucDatDuoc: 'H' };
        grades.endTerm.competencies.giaoTiep = 'Đ';
        grades.endTerm.subjects.ngoaiNgu1 = { diem: 7, mucDatDuoc: 'H' };
    }
    return { id: student.id, ...grades };
});

type FullStudentData = Student & ReturnType<typeof generateAcademicDataGrade45>[number];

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

const MidTermResultsTableGrade45: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 22);
    const emptyRowsCount = 22 - studentsToRender.length;

    return (
        <PageLayout className="landscape-page">
            <div className='text-right text-xs italic mb-2'>Mẫu 7. Dùng cho lớp 4, 5</div>
            <h2 className="text-center text-lg font-bold uppercase mb-2 font-serif">
                BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ GIÁO DỤC GIỮA HỌC KÌ I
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

const EndTermResultsTableGrade45: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 22);
    const emptyRowsCount = 22 - studentsToRender.length;
    return (
        <PageLayout className="landscape-page">
            <div className='text-right text-xs italic mb-2'>Mẫu 8. Dùng cho lớp 4, 5</div>
            <h2 className="text-center text-lg font-bold uppercase mb-2 font-serif">
                BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ GIÁO DỤC CUỐI HỌC KÌ I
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
                            <th colSpan={19} className="border border-slate-300 p-1">Môn học và hoạt động giáo dục</th>
                        </tr>
                        <tr>
                            <th colSpan={2} className="border border-slate-300 p-1">Tiếng Việt</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Toán</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Ngoại ngữ 1</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Lịch sử-Địa lí</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Khoa học</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Tin học-Công nghệ</th>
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
                             const data = student.endTerm;
                             return(
                                <tr key={student.id} className="h-4 text-center">
                                    <td className="border border-slate-300">{index + 1}</td>
                                    <td className="border border-slate-300 text-left pl-2">{student.fullName}</td>
                                    <td className="border border-slate-300">{student.dob}</td>
                                    <td className="border border-slate-300">{student.gender === 'Nữ' ? 'x' : ''}</td>
                                    <td className="border border-slate-300">{data.subjects.tiengViet.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.tiengViet.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.toan.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.toan.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.ngoaiNgu1.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.ngoaiNgu1.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.lichSuDiaLi.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.lichSuDiaLi.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.khoaHoc.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.khoaHoc.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.tinHocCongNghe.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.tinHocCongNghe.diem}</td>
                                    <td className="border border-slate-300">{data.subjects.daoDuc.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.gdtc.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.amNhac.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.miThuat.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.hdtn.mucDatDuoc}</td>
                                    <td className="border border-slate-300">{data.subjects.tiengDanToc.mucDatDuoc}</td>
                                </tr>
                             )
                        })}
                         {emptyRowsCount > 0 && Array.from({ length: emptyRowsCount }).map((_, i) => (
                            <tr key={`empty-end-${i}`} className="h-4">
                                <td className="border border-slate-300">{studentsToRender.length + i + 1}</td>
                                <td className="border border-slate-300"></td>
                                <td className="border border-slate-300"></td>
                                <td className="border border-slate-300"></td>
                                {Array.from({ length: 19 }).map((_, j) => (
                                    <td key={j} className="border border-slate-300"></td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <QualitiesCompetenciesTableGrade45 students={students} term="endTerm" />
        </PageLayout>
    );
};

const Grade45Sem1ResultsPage: React.FC<Grade45Sem1ResultsPageProps> = ({ students }) => {
    const academicDataGrade45 = generateAcademicDataGrade45(students);
    
    const fullStudentData: FullStudentData[] = students.map(student => ({
        ...student,
        ...(academicDataGrade45.find(d => d.id === student.id)!),
    }));

    return (
        <>
            <MidTermResultsTableGrade45 students={fullStudentData} />
            <EndTermResultsTableGrade45 students={fullStudentData} />
        </>
    );
};

export default Grade45Sem1ResultsPage;