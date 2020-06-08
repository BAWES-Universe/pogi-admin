import {CandidateConclusion} from './candidate.conclusion';
import {ConclusionTag} from './conclusion.tag';

export class Conclusion {
  conclusion_uuid: string;
  conclusion_title: string;
  conclusion_description: string;
  conclusion_candidate_count: number;
  conclusion_operator: string;
  conclusion_created_at: string;
  conclusion_updated_at: string;
  candidateConclusions: CandidateConclusion[];
    conclusionTags: ConclusionTag[];
}
