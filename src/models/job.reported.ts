import { Job } from "./job";
import { Student } from "./student";

export class JobReported {
    job_reported_id: number;
    job_id: number;
    student_id: number;
    note: string;
    ip_address: string;
    job_reported_at: string;    
    job: Job;
    student: Student;
}