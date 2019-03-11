import { Agent } from "./agent";
import { City } from "./city";
import { Job } from "./job";
import { SourceSearch } from "./source.search";

export class Employer {
    employer_uuid: string;
    industry_uuid: string;
    city_uuid: string;
    employer_company_name: string;
    employer_logo: string;    
    employer_website: string;
    employer_company_desc: string;
    employer_num_employees: number;
    employer_social_twitter: string;
    employer_social_facebook: string;
    employer_social_instagram: string;
    employer_admin_agent_uuid: string;
    credit: number;
    employer_created_by: string;
    employer_updated_by: string;
    employer_created_at: string;
    employer_updated_at: string;
    profile_photo_url: string;
    adminAgent: Agent;
    agents: Agent[];
    city: City;
    employer_reach_out_limit: number;
    jobs: Job[];
    sourceSearch: SourceSearch;
}