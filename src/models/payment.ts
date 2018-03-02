import {Job} from "./job";

export class Payment {
    payment_uuid:number;
    payment_type_uuid:null;
    employer_uuid:number;
    job_uuid:number
    payment_total:number;
    payment_note:string;
    payment_employer_credit_before:number
    payment_employer_credit_change:string
    payment_employer_credit_after:string
    payment_datetime:string;
    jobs:Job
}