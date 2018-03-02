import { Student } from './student';

export class StudentExperience {
	student_experience_uuid: number;
    student_uuid: number;
    title: string;
    description: string;
    company: string;
    started_at_month_name: string;
    started_at_month: number;
    started_at_year: number;
    ended_at_month_name: string;
    ended_at_month: number;
    ended_at_year: number;
    is_current: number;
    student: Student;
}
