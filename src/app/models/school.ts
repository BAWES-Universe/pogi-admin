import {Candidate} from "./candidate";

export class School {
	school_uuid: string;
    name_en: string;
    name_ar: string;
    domain: string;
    website: string;
    country: string;
    candidate: Candidate;
    candidateEducationsCount: number;
    created_by: string;
}
