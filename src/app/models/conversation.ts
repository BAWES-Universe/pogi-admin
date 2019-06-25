import { Candidate } from "./candidate";
import { Employer } from "./employer";
import { Email } from "./email";

export class Conversation {
    conversation_uuid: string; 
    candidate_uuid: string; 
    employer_uuid: string; 
    conversation_created_at: string;
    candidate_mute_conversation: number;
    candidate: Candidate;
    employer: Employer; 
    emails: Email[];
}