import React, { useState, useEffect, ReactNode } from 'react';
import PageLayout from './PageLayout';
import { Student } from '../types';
import { generateAcademicDataGrade45 } from './Grade45Sem1ResultsPage';

interface Grade45Sem1XmlPageProps {
    students: Student[];
}

// Helper to escape characters for XML string generation
const escapeXml = (unsafe: string | number): string => {
    if (typeof unsafe !== 'string') return String(unsafe);
    return unsafe.replace(/[<>&'"]/g, (c) => {
        switch (c) {
            case '<': return '&lt;';
            case '>': return '&gt;';
            case '&': return '&amp;';
            case '\'': return '&apos;';
            case '"': return '&quot;';
            default: return c;
        }
    });
};

// Generates the raw XML string for the "Copy" function
const generateXmlData = (students: Student[]): string => {
    const academicData = generateAcademicDataGrade45(students);
    const fullData = students.map(s => ({ ...s, ...(academicData.find(a => a.id === s.id)!) }));

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<!-- =================================================================== -->\n`;
    xml += `<!--    Sổ Theo Dõi và Đánh Giá Học Sinh Lớp 4, 5                      -->\n`;
    xml += `<!--    Học Kỳ I - Năm học 2025-2026                                  -->\n`;
    xml += `<!-- =================================================================== -->\n`;
    xml += `<SoTheoDoiHocSinh>\n`;
    xml += `  <!-- Khối thông tin chung về lớp học -->\n`;
    xml += `  <ThongTinLopHoc>\n`;
    xml += `    <Lop>4A1</Lop>\n`;
    xml += `    <NamHoc>2025 - 2026</NamHoc>\n`;
    xml += `    <Truong>Tiểu học VNAISOFT</Truong>\n`;
    xml += `  </ThongTinLopHoc>\n\n`;

    xml += `  <!-- =================================================================== -->\n`;
    xml += `  <!--    Mẫu 7 & 8: Bảng tổng hợp kết quả đánh giá Giữa và Cuối HKI     -->\n`;
    xml += `  <!-- =================================================================== -->\n`;
    xml += `  <KetQuaHocTap HocKy="1">\n`;

    fullData.forEach(student => {
        xml += `    <!-- -------------------------------------------------------- -->\n`;
        xml += `    <!--    Học sinh: ${escapeXml(student.fullName)} - ID: ${student.id}              -->\n`;
        xml += `    <!-- -------------------------------------------------------- -->\n`;
        xml += `    <HocSinh id="${student.id}" hoTen="${escapeXml(student.fullName)}">\n\n`;

        xml += `      <!-- === Đánh giá GIỮA học kỳ 1 === -->\n`;
        xml += `      <GiuaHocKy1>\n`;
        xml += `        <DanhGiaMonHoc>\n`;
        Object.entries(student.midTerm.subjects).forEach(([subject, value]) => {
            // FIX: Add 'mucDatDuoc' to the type guard to ensure the property exists before accessing it.
            if (typeof value === 'object' && value !== null && 'diem' in value && 'mucDatDuoc' in value) {
                xml += `          <MonHoc ten="${subject}">\n`;
                xml += `            <DiemKTDK>${value.diem}</DiemKTDK>\n`;
                xml += `            <MucDatDuoc>${value.mucDatDuoc}</MucDatDuoc>\n`;
                xml += `          </MonHoc>\n`;
            } else if(value) {
                xml += `          <MonHoc ten="${subject}">${value}</MonHoc>\n`;
            }
        });
        xml += `        </DanhGiaMonHoc>\n`;
        xml += `        <DanhGiaPhamChat>\n`;
        Object.entries(student.midTerm.qualities).forEach(([quality, grade]) => {
            if (grade) xml += `          <PhamChat ten="${quality}">${grade}</PhamChat>\n`;
        });
        xml += `        </DanhGiaPhamChat>\n`;
        xml += `        <DanhGiaNangLuc>\n`;
        Object.entries(student.midTerm.competencies).forEach(([competency, grade]) => {
            if (grade) xml += `          <NangLuc ten="${competency}">${grade}</NangLuc>\n`;
        });
        xml += `        </DanhGiaNangLuc>\n`;
        xml += `      </GiuaHocKy1>\n\n`;

        xml += `      <!-- === Đánh giá CUỐI học kỳ 1 === -->\n`;
        xml += `      <CuoiHocKy1>\n`;
        xml += `        <DanhGiaMonHoc>\n`;
        Object.entries(student.endTerm.subjects).forEach(([subject, value]: [string, any]) => {
             if (value && (value.diem !== undefined || value.mucDatDuoc)) {
                xml += `          <MonHoc ten="${subject}">\n`;
                if (value.diem !== undefined) {
                    xml += `            <DiemKTDK>${value.diem}</DiemKTDK>\n`;
                }
                if (value.mucDatDuoc) {
                    xml += `            <MucDatDuoc>${value.mucDatDuoc}</MucDatDuoc>\n`;
                }
                xml += `          </MonHoc>\n`;
            }
        });
        xml += `        </DanhGiaMonHoc>\n`;
        xml += `        <DanhGiaPhamChat>\n`;
        Object.entries(student.endTerm.qualities).forEach(([quality, grade]) => {
            if(grade) xml += `          <PhamChat ten="${quality}">${grade}</PhamChat>\n`;
        });
        xml += `        </DanhGiaPhamChat>\n`;
        xml += `        <DanhGiaNangLuc>\n`;
        Object.entries(student.endTerm.competencies).forEach(([competency, grade]) => {
            if(grade) xml += `          <NangLuc ten="${competency}">${grade}</NangLuc>\n`;
        });
        xml += `        </DanhGiaNangLuc>\n`;
        xml += `      </CuoiHocKy1>\n`;
        xml += `    </HocSinh>\n\n`;
    });

    xml += `  </KetQuaHocTap>\n`;
    xml += `</SoTheoDoiHocSinh>\n`;

    return xml;
};

// --- START: Interactive XML Viewer Components ---

const Indent = ({ level }: { level: number }) => <span className="pr-4">{ '  '.repeat(level) }</span>;

const XmlComment = ({ text, level }: { text: string; level: number }) => (
    <div className="text-green-500 italic">
        <Indent level={level} />
        {text}
    </div>
);

const XmlTag = ({ name, isClosing = false }: { name: string; isClosing?: boolean }) => (
    <span className="text-slate-400">
        &lt;{isClosing ? '/' : ''}<span className="text-red-400">{name}</span>&gt;
    </span>
);

const XmlAttribute = ({ name, value }: { name: string; value: string | number }) => (
  <>
    {' '}
    <span className="text-yellow-400">{name}</span>
    <span className="text-slate-400">="</span>
    <span className="text-cyan-300">{value}</span>
    <span className="text-slate-400">"</span>
  </>
);

const CollapsibleNode = ({ title, children, indentLevel, defaultCollapsed = false }: { title: ReactNode, children?: ReactNode, indentLevel: number, defaultCollapsed?: boolean }) => {
    const [collapsed, setCollapsed] = useState(defaultCollapsed);

    return (
        <div>
            <div className="flex items-center cursor-pointer hover:bg-slate-700/50 rounded" onClick={() => setCollapsed(!collapsed)}>
                <Indent level={indentLevel} />
                <span className="text-yellow-400 w-5 text-center">{collapsed ? '▸' : '▾'}</span>
                {title}
            </div>
            {!collapsed && children}
        </div>
    );
};

const DataNode = ({ name, data, level }: { name: string, data: Record<string, string>, level: number }) => (
    <CollapsibleNode
        indentLevel={level}
        title={<XmlTag name={name} />}
        defaultCollapsed
    >
        {Object.entries(data).map(([key, value]) => (
            <div key={key}>
                <Indent level={level + 1} />
                <span className="text-slate-400">&lt;<span className="text-violet-400">{key}</span>&gt;</span>
                <span className="text-white">{value}</span>
                <span className="text-slate-400">&lt;/<span className="text-violet-400">{key}</span>&gt;</span>
            </div>
        ))}
        <div><Indent level={level} /><XmlTag name={name} isClosing /></div>
    </CollapsibleNode>
);

const TermResultsNode = ({ termData, termName, level, isEndTerm }: { termData: any, termName: string, level: number, isEndTerm: boolean }) => (
    <CollapsibleNode
        indentLevel={level}
        title={<><XmlComment text={`=== Đánh giá ${termName.toUpperCase()} ===`} level={0} /></>}
    >
        <CollapsibleNode indentLevel={level} title={<XmlTag name={isEndTerm ? 'CuoiHocKy1' : 'GiuaHocKy1'} />}>
            <CollapsibleNode indentLevel={level + 1} title={<XmlTag name="DanhGiaMonHoc" />}>
                {Object.entries(termData.subjects).map(([subject, value]: [string, any]) => (
                    <div key={subject}>
                        {typeof value === 'object' && value !== null ? (
                             value && (value.diem !== undefined || value.mucDatDuoc) && (
                                <CollapsibleNode indentLevel={level + 2} title={<><XmlTag name="MonHoc"><XmlAttribute name="ten" value={subject} /></XmlTag></>} defaultCollapsed>
                                    {value.diem !== undefined && <div><Indent level={level+3}/><XmlTag name="DiemKTDK"/>{value.diem}<XmlTag name="DiemKTDK" isClosing/></div>}
                                    {value.mucDatDuoc && <div><Indent level={level+3}/><XmlTag name="MucDatDuoc"/>{value.mucDatDuoc}<XmlTag name="MucDatDuoc" isClosing/></div>}
                                    <div><Indent level={level+2}/><XmlTag name="MonHoc" isClosing/></div>
                                </CollapsibleNode>
                            )
                        ) : (
                             value && <div><Indent level={level+2}/><XmlTag name="MonHoc"><XmlAttribute name="ten" value={subject}/></XmlTag>{value}<XmlTag name="MonHoc" isClosing/></div>
                        )}
                    </div>
                ))}
                <div><Indent level={level+1}/><XmlTag name="DanhGiaMonHoc" isClosing/></div>
            </CollapsibleNode>
            <DataNode name="DanhGiaPhamChat" data={termData.qualities} level={level+1} />
            <DataNode name="DanhGiaNangLuc" data={termData.competencies} level={level+1} />
            <div><Indent level={level}/><XmlTag name={isEndTerm ? 'CuoiHocKy1' : 'GiuaHocKy1'} isClosing/></div>
        </CollapsibleNode>
    </CollapsibleNode>
);


const XmlViewer: React.FC<{ students: Student[] }> = ({ students }) => {
    const academicData = generateAcademicDataGrade45(students);
    const fullData = students.map(s => ({ ...s, ...(academicData.find(a => a.id === s.id)!) }));
    return (
        <div className="bg-slate-800 text-white p-4 rounded-lg overflow-x-auto text-sm ring-1 ring-slate-700 font-mono text-sm leading-relaxed">
            <div><span className="text-slate-400">{`<?xml version="1.0" encoding="UTF-8"?>`}</span></div>
            <XmlComment text="<!-- =================================================================== -->" level={0} />
            <XmlComment text="<!--    Sổ Theo Dõi và Đánh Giá Học Sinh Lớp 4, 5                      -->" level={0} />
            <XmlComment text="<!--    Học Kỳ I - Năm học 2025-2026                                  -->" level={0} />
            <XmlComment text="<!-- =================================================================== -->" level={0} />

            <CollapsibleNode indentLevel={0} title={<XmlTag name="SoTheoDoiHocSinh" />}>
                <CollapsibleNode indentLevel={1} title={<><XmlComment text="<!-- Khối thông tin chung về lớp học -->" level={0}/></>}>
                    <CollapsibleNode indentLevel={1} title={<XmlTag name="ThongTinLopHoc" />}>
                        <div><Indent level={2}/><XmlTag name="Lop"/>4A1<XmlTag name="Lop" isClosing/></div>
                        <div><Indent level={2}/><XmlTag name="NamHoc"/>2025 - 2026<XmlTag name="NamHoc" isClosing/></div>
                        <div><Indent level={2}/><XmlTag name="Truong"/>Tiểu học VNAISOFT<XmlTag name="Truong" isClosing/></div>
                        <div><Indent level={1}/><XmlTag name="ThongTinLopHoc" isClosing/></div>
                    </CollapsibleNode>
                </CollapsibleNode>
                
                 <div className="mt-4">
                    <XmlComment text="<!-- =================================================================== -->" level={2}/>
                    <XmlComment text="<!--    Mẫu 7 & 8: Bảng tổng hợp kết quả đánh giá Giữa và Cuối HKI     -->" level={2}/>
                    <XmlComment text="<!-- =================================================================== -->" level={2}/>
                 </div>

                <CollapsibleNode indentLevel={2} title={<XmlTag name="KetQuaHocTap"><XmlAttribute name="HocKy" value="1"/></XmlTag>}>
                    {fullData.map(student => (
                         <div key={student.id} className="mt-6">
                            <XmlComment text={`<!-- -------------------------------------------------------- -->`} level={3}/>
                            <XmlComment text={`<!--    Học sinh: ${student.fullName} - ID: ${student.id}              -->`} level={3}/>
                            <XmlComment text={`<!-- -------------------------------------------------------- -->`} level={3}/>
                            <CollapsibleNode
                                indentLevel={3}
                                defaultCollapsed
                                title={<XmlTag name="HocSinh"><XmlAttribute name="id" value={student.id}/><XmlAttribute name="hoTen" value={student.fullName}/></XmlTag>}
                            >
                                <TermResultsNode termData={student.midTerm} termName="Giữa học kỳ 1" level={4} isEndTerm={false} />
                                <TermResultsNode termData={student.endTerm} termName="Cuối học kỳ 1" level={4} isEndTerm={true} />
                                <div><Indent level={3}/><XmlTag name="HocSinh" isClosing/></div>
                            </CollapsibleNode>
                         </div>
                    ))}
                    <div><Indent level={2}/><XmlTag name="KetQuaHocTap" isClosing/></div>
                </CollapsibleNode>
                <div><Indent level={0}/><XmlTag name="SoTheoDoiHocSinh" isClosing/></div>
            </CollapsibleNode>
        </div>
    );
};

// --- END: Interactive XML Viewer Components ---

const Grade45Sem1XmlPage: React.FC<Grade45Sem1XmlPageProps> = ({ students }) => {
    const [xmlString, setXmlString] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setXmlString(generateXmlData(students));
    }, [students]);

    const handleCopy = () => {
        if (navigator.clipboard && xmlString) {
            navigator.clipboard.writeText(xmlString);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <PageLayout>
            <div className="flex justify-between items-center mb-6 print:hidden">
                <h2 className="text-xl font-bold uppercase font-serif text-slate-700">
                    Dữ Liệu Sổ Theo Dõi - Định Dạng XML (Học Kỳ I)
                </h2>
                <button 
                    onClick={handleCopy} 
                    className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
                >
                    {copied ? 'Đã sao chép!' : 'Sao chép XML'}
                </button>
            </div>
            <XmlViewer students={students} />
        </PageLayout>
    );
};

export default Grade45Sem1XmlPage;