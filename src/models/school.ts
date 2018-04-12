import {Student} from "./student";

export class School {
	school_uuid: string;
    name_en: string;
    name_ar: string;
    domain: string;
    website: string;
    country: string;
    student: Student;
    studentEducationsCount: number;
    created_by: string;
}
