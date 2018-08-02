import { Conclusion } from "./conclusion";
import { Candidate } from "./candidate";

export class CandidateConclusion {
    conclusion_tag_uuid: string; 
    candidate_uuid: string;
    conclusion_uuid: string;
    candidate: Candidate;
    conclusion: Conclusion;
}