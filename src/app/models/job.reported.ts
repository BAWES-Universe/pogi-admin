import { Job } from "./job";
import { Candidate } from "./candidate";

export class JobReported {
    job_reported_uuid: string;
    job_uuid: string;
    candidate_uuid: string;
    note: string;
    ip_address: string;
    job_reported_at: string;    
    job: Job;
    candidate: Candidate;
}