import { Agent } from "./agent";
import { Candidate } from "./candidate";

export class Email {
    email_uuid: string; 
    conversation_uuid: string; 
    candidate_uuid: string; 
    agent_uuid: string; 
    email_sender_type: number; 
    email_to: string; 
    email_from: string; 
    email_from_ip: string; 
    email_text: string; 
    email_num_attachments: number; 
    email_attachments_filesize: number; 
    email_creation_source: string; 
    email_requires_processing: number; 
    email_contents: string; 
    mark_read: number; 
    email_created_at: string; 
    candidate: Candidate; 
    agent: Agent;
}