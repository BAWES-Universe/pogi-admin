import { Candidate } from "./candidate";
import { Agent } from "./agent";

export class CandidateReported {
    candidate_reported_uuid: string;
    candidate_uuid: string;
    agent_uuid: string;
    note: string;
    ip_address: string;
    candidate_reported_at: string;
    candidate: Candidate;
    agent: Agent;
}