import {Student} from "./student";

export class University {
	university_uuid: string;
    university_name_en: string;
    university_name_ar: string;
    university_domain: string;
    university_website: string;
    university_country: string;
    student: Student;
    studentEducationsCount: number;
}
