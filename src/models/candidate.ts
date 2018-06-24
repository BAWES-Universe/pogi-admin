import { Country } from './country';
import { CandidateEducation } from './candidate.education';
import { CandidateExperience } from './candidate.experience';
import { CandidateJobApplication } from './candidate.job.application';
import { CandidateTag } from './candidate.tag';
import {City} from "./city";

export class Candidate {
    candidate_uuid: string;
    country_uuid: string;
    username: string;
    firstname: string;
    lastname: string;
    objective: string;
    cv: string;
    dob: string;
    email: string;
    email_preferene: number;
    contact_number: string;
    gender: number;
    transportation: number;
    verification_attachment: string;
    id_verification: number;
    id_number: string;
    banned: number;
    profile_photo: string;
    profile_video: string;
    status: number;
    candidate_created_at: number;
    candidate_updated_at: number;
    country: Country;
    city: City;
    candidateEducation: CandidateEducation[];
    candidateExperience: CandidateExperience[];
    candidateJobApplication: CandidateJobApplication[];
    candidateTag: CandidateTag[];
}
