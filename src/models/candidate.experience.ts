import { Candidate } from './candidate';

export class CandidateExperience {
	candidate_experience_uuid: string;
    candidate_uuid: string;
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
    candidate: Candidate;
}
