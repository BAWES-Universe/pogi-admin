import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';

/**
 * Manages Payment Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class PaymentService {
    private _paymentEndpoint: string = "/payments";

    
    constructor(
        private _authHttp: AuthHttpService,
    ) { }

    /**
     * List payments
     * @returns {Observable<any>}
     */
    list(page: number, urlParams = ''): Observable<any> {
        let url = this._paymentEndpoint + '?expand=stripePayment,stripeSource,stripeRefund,job,agent,employer,paymentType&page=' + page + urlParams;
        return this._authHttp.getResponse(url);
    }

     /**
     * List Cards
     * @returns {Observable<any>}
     */
    listCards(page: number, urlParams = ''): Observable<any> {
        let url = this._paymentEndpoint + '/list-all-cards?expand=payments,agent&page=' + page + urlParams;
        return this._authHttp.getResponse(url);
    }

    /**
     * view payment source detail 
     */
    viewSource(stripe_source_uuid: string): Observable<any> {
        let url = this._paymentEndpoint + '/view-source/' + stripe_source_uuid + '?expand=payments,agent';
        return this._authHttp.get(url);
    }

    /**
     * List all cards saved by agent
     * @returns {Observable<any>}
     */
    listAgentCard(agent_uuid): Observable<any> {
        let url = this._paymentEndpoint + '/list-card/'+ agent_uuid+ '?expand=payments';
        return this._authHttp.getResponse(url);
    }

    /**
     * View payment detail
     * @returns {Observable<any>}
     */
    view(payment_uuid: string): Observable<any> {
        let url = this._paymentEndpoint + '/view/' + payment_uuid + '?expand=stripePayment,stripeSource,stripeRefund,job,agent,employer,paymentType';
        return this._authHttp.get(url);
    }

    /**
     * refund
     * @returns { Observable<any> }
     */
    refund(charge: string): Observable<any> {
        let url = this._paymentEndpoint + '/refund';
        return this._authHttp.post(url, {
            'charge': charge
        });
    }

    /**
     * add credits
     * @param { string } employer_uuid
     * @param { number } amount
     * @returns { Observable<any> }
     */
    addCredits(employer_uuid: string, amount: number): Observable<any> {
        let url = this._paymentEndpoint;
        return this._authHttp.post(url, {
            'employer_uuid': employer_uuid,
            'amount': amount
        });
    }
}