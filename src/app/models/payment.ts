import {Job} from "./job";
import { StripeRefund } from "./stripe.refund";
import { StripePayment } from "./stripe.payment";
import { SourceSearch } from "./source.search";
import { StripeSource } from "./stripe.source";

export class Payment {
    payment_uuid: string;
    payment_type_uuid: string;
    employer_uuid: string;
    job_uuid: string
    payment_total: number;
    payment_note: string;
    payment_employer_credit_before: number;
    payment_employer_credit_change: string;
    payment_employer_credit_after: string;
    payment_datetime: string;
    jobs: Job;
    stripeRefund: StripeRefund;
    stripePayment: StripePayment;
    sourceSearch: SourceSearch;
    stripeSource: StripeSource;
}