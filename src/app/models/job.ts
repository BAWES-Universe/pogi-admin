import { Employer } from './employer';
import { City } from './city';
import { JobType } from './job.type';
import { Agent } from './agent';
import { StripePayment } from './stripe.payment';
import { StripeRefund } from './stripe.refund';
import { Candidate } from './candidate';

export class Job {
	job_uuid: string;
	job_type_uuid: string;
	employer_uuid: string;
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
  job_salary_min: number;
  job_salary_max: number;
  salary_currency: string;
	job_created_at: string;
	job_updated_at: string;
	job_views_today: number;
	job_views_week: number;
	job_views_month: number;
	job_impressions_today: number;
	job_impressions_week: number;
	job_impressions_month: number;
	employer: Employer;
	location: City;
	jobType: JobType;
	questions: Question[];
	agent: Agent;
	stripePayment: StripePayment[];
	stripeRefund: StripeRefund[];
	applicants: Candidate[];
}

export class Question {
	job_uuid: string;
	job_question_uuid: string;
	question: string;
}
