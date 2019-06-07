import { Employer } from './employer';
import { SourceSearch } from './source.search';

export class Agent {
    agent_uuid: string;
    first_name: string;
    last_name: string;
    contact_number: string;
    contact_number_prefix: number;
    email: string;
    new_email: string;
    limit_email: string;
    email_verification: number;
    status: number;
    profile_photo: string;
    created_at: string;
    updated_at: string;
    is_deleted: string;
    employers: Employer[];
    sourceSearch: SourceSearch[];
}
