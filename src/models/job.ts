import { Employer } from './employer';
import { City } from './city';
import { JobType } from './job.type';
import { Agent } from './agent';

export class Job {
	job_uuid: number;
	job_type_uuid: number;
	employer_uuid: number;
	job_title: string;
	job_pay: number;
	job_location: number;
	job_is_remote_work: number;
	job_start_date: string;
	job_responsibilities: string;
	job_desired_skill: string;
	job_other_qualifications: string;
	job_compensation: string;
	job_max_applicants: number;
	job_current_num_applicants: number;
	job_status: number;
	salary: number;
	salary_currency: string;
	job_created_at: string;
	job_updated_at: string;
	employer: Employer;	
	location: City;
	jobType: JobType;
	questions: Question[];
	agent: Agent;
}

export class Question {
	job_uuid: number;
	job_question_uuid: number;
	question: string;
}
