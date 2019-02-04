export class StripeSource {
    stripe_source_uuid: string;
    agent_uuid: string;
    card_last4: number;
    stripe_customer: string;
    card_exp_month: number;
    card_exp_year: number;
    card_brand: string;
    card_country: string;
    card_cvc_check: string;
    card_fingerprint: string;
    card_funding: string;
    card_three_d_secure: string;
    type: string;
    livemode: string;
    status: string;
    usage: string;
}
