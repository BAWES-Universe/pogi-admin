
import { StudentEducationMajor } from './student.education.major';
import { Student } from './student';
import { School } from './school';

export class StudentEducation {
	student_education_uuid: string;
    student_uuid: string;
    university_uuid: string;
    degree_uuid: string;
    graduation_month: number;
    graduation_month_name: string;
    graduation_year: number;
    gpa: number;
    max_gpa: number;
    description: string;
    studentEducationMajors: StudentEducationMajor[];
    student: Student;
    school: School;
}
