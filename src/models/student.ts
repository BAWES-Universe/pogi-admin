import { Country } from './country';
import { StudentEducation } from './student.education';
import { StudentExperience } from './student.experience';
import { StudentJobApplication } from './student.job.application';
import { StudentTag } from './student.tag';
import {City} from "./city";

export class Student {
    student_uuid: string;
    country_uuid: string;
    username: string;
    firstname: string;
    lastname: string;
    objective: string;
    cv: string;
    dob: string;
    email: string;
    email_preferene: number;
    contact_number: string;
    gender: number;
    transportation: number;
    verification_attachment: string;
    id_verification: number;
    id_number: string;
    banned: number;
    profile_photo: string;
    profile_video: string;
    status: number;
    student_created_at: number;
    student_updated_at: number;
    country: Country;
    city: City;
    studentEducation: StudentEducation[];
    studentExperience: StudentExperience[];
    studentJobApplication: StudentJobApplication[];
    studentTag: StudentTag[];
}
