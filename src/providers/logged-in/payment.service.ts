import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';

/**
 * Manages Payment Functionality on the server
 */
@Injectable()
export class PaymentService {
    private _agentEndpoint: string = "/payments";

    constructor(
        private _authHttp: AuthHttpService,
    ) { }

    /**
     * List payments
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._agentEndpoint + '?expand=job,agent,employer,paymentType&page=' + page;
       return this._authHttp.getResponse(url);
   }
}