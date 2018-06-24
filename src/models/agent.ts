import { Employer } from './employer';

export class Agent {
    agent_uuid: string;
    first_name: string;
    last_name: string;    
    contact_number: string;
    credit: number;
    email: string;
    email_verification: number;
    status: number;
    email_preference: string;
    profile_photo: string;
    created_at: string;
    updated_at: string;
    employers: Employer[];
}