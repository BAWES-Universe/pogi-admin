import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';

/**
 * Manages Invoice Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class InvoiceService {
    private _InvoiceEndpoint: string = "/invoices";
    
    constructor(
        private _authHttp: AuthHttpService,
    ) { }
    
    /**
     * List Invoices
     * @returns {Observable<any>}
     */
    list(page: number, urlParams = ''): Observable<any> {
        let url = this._InvoiceEndpoint + '?expand=payments,creditPayment,employer,job&page=' + page + urlParams;
        return this._authHttp.getResponse(url);
    }

    /**
     * View Invoice detail
     * @returns {Observable<any>}
     */
    view(Invoice_uuid: string): Observable<any> {
        let url = this._InvoiceEndpoint + '/' + Invoice_uuid + '?expand=payments,creditPayment,employer,job';
        return this._authHttp.get(url);
    }
}