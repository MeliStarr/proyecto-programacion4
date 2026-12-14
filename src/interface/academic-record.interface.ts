export interface AcademicRecord {
    universityId: number;
    enrolment: string;
    document: string;
    fullname: string;
    program: string;
    semester: number | null;
    academicYear: number | null;
    average: number;
    status: 'ACTIVE' | 'INACTIVE' | 'GRADUATED';//el ultimo hay q quitar
}