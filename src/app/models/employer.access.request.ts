import {Employer} from "./employer";
import {Agent} from "./agent";

export class EmployerAccessRequest {
    request_uuid: string;
    agent_uuid: string;
    employer_uuid: string;
    status: string;
    admin_status: string;
    is_deleted: string;
    created_on: string;
    employer: Employer;
    agent: Agent;
}