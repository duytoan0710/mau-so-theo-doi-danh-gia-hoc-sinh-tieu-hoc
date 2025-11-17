import React from 'react';
import PageLayout from './PageLayout';

export const studentData = [
    { id: 1, fullName: 'Nguyễn Văn Nam', dob: '05/01/2019', gender: 'Nam' },
    { id: 2, fullName: 'Trần Vân Lan', dob: '14/02/2019', gender: 'Nữ' },
    { id: 3, fullName: 'Lê Văn Huy', dob: '28/02/2019', gender: 'Nam' },
    { id: 4, fullName: 'Phạm Văn Linh', dob: '09/03/2019', gender: 'Nam' },
    { id: 5, fullName: 'Hoàng Văn Tuấn', dob: '21/03/2019', gender: 'Nam' },
    { id: 6, fullName: 'Huỳnh Văn Hương', dob: '07/04/2019', gender: 'Nữ' },
    { id: 7, fullName: 'Phan Văn Phúc', dob: '19/04/2019', gender: 'Nam' },
    { id: 8, fullName: 'Vũ Văn Đạt', dob: '30/05/2019', gender: 'Nam' },
    { id: 9, fullName: 'Đặng Văn Trang', dob: '12/06/2019', gender: 'Nữ' },
    { id: 10, fullName: 'Bùi Văn Dũng', dob: '25/06/2019', gender: 'Nam' },
    { id: 11, fullName: 'Đỗ Văn Thảo', dob: '08/07/2019', gender: 'Nữ' },
    { id: 12, fullName: 'Lý Văn Long', dob: '16/08/2019', gender: 'Nam' },
    { id: 13, fullName: 'Hà Văn Hạnh', dob: '29/08/2019', gender: 'Nữ' },
    { id: 14, fullName: 'Dương Văn Sơn', dob: '11/09/2019', gender: 'Nam' },
    { id: 15, fullName: 'Võ Văn Mai', dob: '24/09/2019', gender: 'Nữ' },
    { id: 16, fullName: 'Trương Văn Tâm', dob: '06/10/2019', gender: 'Nam' },
    { id: 17, fullName: 'Cao Văn Vy', dob: '18/11/2019', gender: 'Nữ' },
    { id: 18, fullName: 'Lâm Văn Phong', dob: '27/11/2019', gender: 'Nam' },
    { id: 19, fullName: 'Ngô Văn Giang', dob: '05/01/2019', gender: 'Nam' },
    { id: 20, fullName: 'Trịnh Văn Khoa', dob: '22/12/2019', gender: 'Nam' },
];

export const sem2AcademicData = studentData.map(student => {
    const evaluation = {
        kqgd: 'T', // Tốt
        khenThuongCuoiNam: true,
        khenThuongDotXuat: false,
        chuaLenLop: false,
        ghiChu: ''
    };

    if (student.id === 1) {
        evaluation.kqgd = 'XS'; // Xuất sắc
    } else if (student.id === 2) { 
        evaluation.kqgd = 'XS'; 
        evaluation.khenThuongDotXuat = true;
        evaluation.ghiChu = 'Học sinh tiêu biểu';
    } else if (student.id === 4) {
        evaluation.kqgd = 'C'; // Chưa hoàn thành
        evaluation.khenThuongCuoiNam = false;
        evaluation.chuaLenLop = true;
        evaluation.ghiChu = 'Rèn luyện hè';
    } else if (student.id % 5 === 0) { 
        evaluation.kqgd = 'H'; // Hoàn thành
        evaluation.khenThuongCuoiNam = false;
    }


    const grades = {
        midTerm: { // Giữa Học Kỳ II
            subjects: { tiengViet: 'T', toan: 'T', ngoaiNgu1: 'H', daoDuc: 'T', tnxh: 'T', gdtc: 'H', amNhac: 'T', miThuat: 'H', hdtn: 'T', tiengDanToc: '' },
            qualities: { yeuNuoc: 'T', nhanAi: 'T', chamChi: 'T', trungThuc: 'T', trachNhiem: 'T' },
            competencies: { tuChu: 'T', giaoTiep: 'T', gqvd: 'Đ', ngonNgu: 'T', tinhToan: 'T', thamMi: 'Đ', theChat: 'Đ' },
        },
        endTerm: { // Cuối Năm Học
            subjects: { tiengViet: { diem: 10, mucDatDuoc: 'T' }, toan: { diem: 10, mucDatDuoc: 'T' }, ngoaiNgu1: 'T', daoDuc: 'T', tnxh: 'T', gdtc: 'T', amNhac: 'T', miThuat: 'T', hdtn: 'T', tiengDanToc: '' },
            qualities: { yeuNuoc: 'T', nhanAi: 'T', chamChi: 'T', trungThuc: 'T', trachNhiem: 'T' },
            competencies: { tuChu: 'T', giaoTiep: 'T', gqvd: 'T', ngonNgu: 'T', tinhToan: 'T', thamMi: 'T', theChat: 'T' },
            evaluation: evaluation
        }
    };
    if (student.id % 4 === 0) { // Student improved from sem 1
        grades.midTerm.subjects.toan = 'H';
        grades.midTerm.qualities.chamChi = 'Đ';
        grades.endTerm.subjects.toan = { diem: 8, mucDatDuoc: 'H' };
        grades.endTerm.qualities.chamChi = 'T';
    } else if (student.id % 3 === 0) { // Student improved from sem 1
        grades.midTerm.subjects.tiengViet = 'T';
        grades.midTerm.competencies.giaoTiep = 'Đ';
        grades.endTerm.subjects.tiengViet = { diem: 8, mucDatDuoc: 'H' };
        grades.endTerm.competencies.giaoTiep = 'T';
    }
    return { id: student.id, ...grades };
});

type FullStudentData = (typeof studentData)[0] & (typeof sem2AcademicData)[0];

const QualitiesCompetenciesTable: React.FC<{ students: FullStudentData[], term: 'midTerm' | 'endTerm' }> = ({ students, term }) => {
    const studentsToRender = students.slice(0, 29);
    const emptyRowsCount = 29 - studentsToRender.length;
    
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
                        <th colSpan={7} className="border border-slate-300 p-1">Năng lực cốt lõi</th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-24">Ghi chú</th>
                    </tr>
                    <tr>
                        <th rowSpan={2} className="border border-slate-300 p-1">Yêu nước</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Nhân ái</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Chăm chỉ</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Trung thực</th>
                        <th rowSpan={2} className="border border-slate-300 p-1">Trách nhiệm</th>
                        <th colSpan={3} className="border border-slate-300 p-1">Năng lực chung</th>
                        <th colSpan={4} className="border border-slate-300 p-1">Năng lực đặc thù</th>
                    </tr>
                    <tr>
                        <th className="border border-slate-300 p-1">Tự chủ và tự học</th>
                        <th className="border border-slate-300 p-1">Giao tiếp và hợp tác</th>
                        <th className="border border-slate-300 p-1">GQVD và sáng tạo</th>
                        <th className="border border-slate-300 p-1">Ngôn ngữ</th>
                        <th className="border border-slate-300 p-1">Tính toán</th>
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
                            {Array.from({ length: 13 }).map((_, j) => (
                                <td key={j} className="border border-slate-300"></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};

const MidSem2ResultsTable: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 29);
    const emptyRowsCount = 29 - studentsToRender.length;

    return (
        <PageLayout className="landscape-page">
            <div className='text-right text-xs italic mb-2'>Mẫu 1. Dùng cho lớp 1, 2</div>
            <h2 className="text-center text-lg font-bold uppercase mb-2 font-serif">
                BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ GIÁO DỤC GIỮA HỌC KÌ II
            </h2>
            <div className="text-center font-bold font-serif mb-4">
                <p>NĂM HỌC 2025 - 2026 ......... LỚP: 1A1 ......... TRƯỜNG: Tiểu học VNAISOFT</p>
            </div>
            <div className="overflow-x-auto text-[10px] font-serif">
                <table className="w-full min-w-[1000px] border-collapse border border-slate-400">
                    <thead className="bg-slate-100 text-center font-bold align-middle text-[10px]">
                        <tr>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-8">STT</th>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-32">
                                HỌ VÀ TÊN
                                <br />
                                HỌC SINH
                            </th>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-20">
                                Ngày, tháng, năm
                                <br />
                                sinh
                            </th>
                            <th rowSpan={3} className="border border-slate-300 p-1 w-8">Nữ</th>
                            <th colSpan={10} className="border border-slate-300 p-1">Môn học và hoạt động giáo dục</th>
                        </tr>
                        <tr>
                            <th rowSpan={2} className="border border-slate-300 p-1">Tiếng Việt</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Toán</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Ngoại ngữ 1</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Đạo đức</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Tự nhiên và xã hội</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Giáo dục thể chất</th>
                            <th colSpan={2} className="border border-slate-300 p-1">Nghệ thuật</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Hoạt động trải nghiệm</th>
                            <th rowSpan={2} className="border border-slate-300 p-1">Tiếng dân tộc</th>
                        </tr>
                        <tr>
                            <th className="border border-slate-300 p-1">Âm nhạc</th>
                            <th className="border border-slate-300 p-1">Mĩ thuật</th>
                        </tr>
                    </thead>
                    <tbody className="text-[8px]">
                        {studentsToRender.map((student, index) => {
                            const subjects = student.midTerm?.subjects;
                            return (
                                <tr key={student.id} className="h-4 text-center">
                                    <td className="border border-slate-300 text-center text-slate-600">{index + 1}</td>
                                    <td className="border border-slate-300 text-left pl-2">{student.fullName}</td>
                                    <td className="border border-slate-300">{student.dob}</td>
                                    <td className="border border-slate-300">{student.gender === 'Nữ' ? 'x' : ''}</td>
                                    <td className="border border-slate-300">{subjects?.tiengViet}</td>
                                    <td className="border border-slate-300">{subjects?.toan}</td>
                                    <td className="border border-slate-300">{subjects?.ngoaiNgu1}</td>
                                    <td className="border border-slate-300">{subjects?.daoDuc}</td>
                                    <td className="border border-slate-300">{subjects?.tnxh}</td>
                                    <td className="border border-slate-300">{subjects?.gdtc}</td>
                                    <td className="border border-slate-300">{subjects?.amNhac}</td>
                                    <td className="border border-slate-300">{subjects?.miThuat}</td>
                                    <td className="border border-slate-300">{subjects?.hdtn}</td>
                                    <td className="border border-slate-300">{subjects?.tiengDanToc}</td>
                                </tr>
                            )
                        })}
                        {emptyRowsCount > 0 && Array.from({ length: emptyRowsCount }).map((_, i) => (
                            <tr key={`empty-mid-${i}`} className="h-4">
                                <td className="border border-slate-300 text-center text-slate-600">{studentsToRender.length + i + 1}</td>
                                <td className="border border-slate-300"></td>
                                <td className="border border-slate-300"></td>
                                <td className="border border-slate-300"></td>
                                {Array.from({ length: 10 }).map((_, j) => (
                                    <td key={j} className="border border-slate-300"></td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <QualitiesCompetenciesTable students={students} term="midTerm"/>
        </PageLayout>
    );
};

const EndOfYearSubjectsTable: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 29);
    const emptyRowsCount = 29 - studentsToRender.length;
    return (
        <div className="overflow-x-auto text-[10px] font-serif">
            <table className="w-full min-w-[1000px] border-collapse border border-slate-400">
                <thead className="bg-slate-100 text-center font-bold align-middle text-[10px]">
                    <tr>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-8">STT</th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-32">
                            HỌ VÀ TÊN
                            <br />
                            HỌC SINH
                        </th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-20">
                            Ngày, tháng, năm
                            <br />
                            sinh
                        </th>
                        <th rowSpan={3} className="border border-slate-300 p-1 w-8">Nữ</th>
                        <th colSpan={12} className="border border-slate-300 p-1">Môn học và hoạt động giáo dục</th>
                    </tr>
                    <tr>
                        <th colSpan={2} className="border border-slate-300 p-1">Tiếng Việt</th>
                        <th colSpan={2} className="border border-slate-300 p-1">Toán</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 align-bottom">Ngoại ngữ 1</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 align-bottom">Đạo đức</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 align-bottom">T.nhiên-X.hội</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 align-bottom">GD thể chất</th>
                        <th colSpan={2} className="border border-slate-300 p-1">Nghệ thuật</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 align-bottom">HĐ trải nghiệm</th>
                        <th rowSpan={2} className="border border-slate-300 p-1 align-bottom">Tiếng dân tộc</th>
                    </tr>
                    <tr>
                        <th className="border border-slate-300 p-1 font-normal text-[10px] leading-tight">Điểm KTTK</th>
                        <th className="border border-slate-300 p-1 font-normal text-[10px] leading-tight">Mức đạt được</th>
                        <th className="border border-slate-300 p-1 font-normal text-[10px] leading-tight">Điểm KTTK</th>
                        <th className="border border-slate-300 p-1 font-normal text-[10px] leading-tight">Mức đạt được</th>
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
                                <td className="border border-slate-300">{subjects?.tiengViet?.diem}</td>
                                <td className="border border-slate-300">{subjects?.tiengViet?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.toan?.diem}</td>
                                <td className="border border-slate-300">{subjects?.toan?.mucDatDuoc}</td>
                                <td className="border border-slate-300">{subjects?.ngoaiNgu1}</td>
                                <td className="border border-slate-300">{subjects?.daoDuc}</td>
                                <td className="border border-slate-300">{subjects?.tnxh}</td>
                                <td className="border border-slate-300">{subjects?.gdtc}</td>
                                <td className="border border-slate-300">{subjects?.amNhac}</td>
                                <td className="border border-slate-300">{subjects?.miThuat}</td>
                                <td className="border border-slate-300">{subjects?.hdtn}</td>
                                <td className="border border-slate-300">{subjects?.tiengDanToc}</td>
                            </tr>
                         )
                    })}
                     {emptyRowsCount > 0 && Array.from({ length: emptyRowsCount }).map((_, i) => (
                        <tr key={`empty-end-subj-${i}`} className="h-4">
                            <td className="border border-slate-300 text-center text-slate-600">{studentsToRender.length + i + 1}</td>
                            <td className="border border-slate-300"></td>
                            <td className="border border-slate-300"></td>
                            <td className="border border-slate-300"></td>
                            {Array.from({ length: 12 }).map((_, j) => (
                                <td key={j} className="border border-slate-300"></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const EvaluationSummaryTable: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    const studentsToRender = students.slice(0, 29);
    const emptyRowsCount = 29 - studentsToRender.length;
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


const EndOfYearResultsTable: React.FC<{ students: FullStudentData[] }> = ({ students }) => {
    return (
        <PageLayout className="landscape-page">
            <div className='text-right text-xs italic mb-2'>Mẫu 1. Dùng cho lớp 1, 2</div>
            <h2 className="text-center text-lg font-bold uppercase mb-2 font-serif">
                BẢNG TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ GIÁO DỤC CUỐI NĂM HỌC
            </h2>
            <div className="text-center font-bold font-serif mb-4">
                <p>NĂM HỌC 2025 - 2026 ......... LỚP: 1A1 ......... TRƯỜNG: Tiểu học VNAISOFT</p>
            </div>
            
            {/* Part 1: Subjects Table */}
            <EndOfYearSubjectsTable students={students} />

            {/* Part 2: Qualities and Competencies Table */}
            <QualitiesCompetenciesTable students={students} term="endTerm"/>

            {/* Part 3: Evaluation Summary Table */}
            <EvaluationSummaryTable students={students} />
        </PageLayout>
    );
};


const EndOfYearResultsPage: React.FC = () => {
    const fullStudentData: FullStudentData[] = studentData.map(student => ({
        ...student,
        ...(sem2AcademicData.find(d => d.id === student.id)!),
    }));

    return (
        <>
            <MidSem2ResultsTable students={fullStudentData} />
            <EndOfYearResultsTable students={fullStudentData} />
        </>
    );
};

export default EndOfYearResultsPage;
