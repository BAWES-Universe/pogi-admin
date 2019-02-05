export class StripeRefund {
    stripe_refund_uuid: string;
    id: string;
    amount: number;
    balance_transaction: string;
    charge: string;
    created: number;
    currency: string;
    metadata: string;//json encoded 
    reason: string;
    receipt_number: string;
    status: string;
    refund_datetime: string;
}