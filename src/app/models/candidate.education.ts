
import { CandidateEducationMajor } from './candidate.education.major';
import { Candidate } from './candidate';
import { School } from './school';

export class CandidateEducation {
	candidate_education_uuid: string;
    candidate_uuid: string;
    school_uuid: string;
    degree_uuid: string;
    graduation_month_start: number;
    graduation_year_start: number;
    graduation_month_end: number;
    graduation_year_end: number;
    is_complete: number;
    gpa: number;
    max_gpa: number;
    description: string;
    candidate_education_created_at: string;
    candidate_education_updated_at: string;
    candidateEducationMajors: CandidateEducationMajor[];
    candidate: Candidate;
    school: School;
}
