
import { CandidateEducationMajor } from './candidate.education.major';
import { Candidate } from './candidate';
import { School } from './school';

export class CandidateEducation {
	candidate_education_uuid: string;
    candidate_uuid: string;
    university_uuid: string;
    degree_uuid: string;
    graduation_month: number;
    graduation_month_name: string;
    graduation_year: number;
    gpa: number;
    max_gpa: number;
    description: string;
    candidateEducationMajors: CandidateEducationMajor[];
    candidate: Candidate;
    school: School;
}
