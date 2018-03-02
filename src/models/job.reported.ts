import { Job } from "./job";
import { Student } from "./student";

export class JobReported {
    job_reported_uuid: number;
    job_uuid: number;
    student_uuid: number;
    note: string;
    ip_address: string;
    job_reported_at: string;    
    job: Job;
    student: Student;
}