import { Payment } from "./payment";

export class Invoice {
    invoice_uuid: string;
    agent_uuid: string;
    employer_uuid: string;
    job_uuid: string;
    invoice_created_at: string;
    invoice_updated_at: string;
    payments: Payment[];
    creditPayment: Payment;//payment by credit 
}