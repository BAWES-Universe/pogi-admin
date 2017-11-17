
import { StudentEducationMajor } from './student.education.major';
import { Student } from './student';
import { University } from './university';

export class StudentEducation {
	student_education_id: number;
    student_id: number;
    university_id: number;
    degree_id: number;
    graduation_month: number;
    graduation_month_name: string;
    graduation_year: number;
    gpa: number;
    max_gpa: number;
    description: string;
    studentEducationMajors: StudentEducationMajor[];
    student: Student;
    university: University;
}
