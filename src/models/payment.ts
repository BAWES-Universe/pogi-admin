import {Job} from "./job";

export class Payment {
    payment_id:number;
    payment_type_id:null;
    employer_id:number;
    job_id:number
    payment_total:number;
    payment_note:string;
    payment_employer_credit_before:number
    payment_employer_credit_change:string
    payment_employer_credit_after:string
    payment_datetime:string;
    jobs:Job
}