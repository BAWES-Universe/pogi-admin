import { Job } from "./job";
import { Student } from "./student";

export class JobReported {
    job_reported_uuid: string;
    job_uuid: string;
    student_uuid: string;
    note: string;
    ip_address: string;
    job_reported_at: string;    
    job: Job;
    student: Student;
}