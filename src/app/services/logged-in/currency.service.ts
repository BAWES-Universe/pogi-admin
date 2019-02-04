import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Currency } from '../../models/currency';

/**
 * Manages Currency Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class CurrencyService {
    private _currencyEndpoint: string = "/currencies";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List currencies
     * @returns {Observable<any>}
     */
    list(page: number): Observable<any> {
        let url = this._currencyEndpoint + '?page=' + page;
        return this._authhttp.getResponse(url);
    }

    /**
     * Update currency sort order 
     * @returns {Observable<any>}
     */
    update(currency: Currency): Observable<any> {
        const url = this._currencyEndpoint + '/' + currency.currency;
        let params = {
            'sort_order': currency.sort_order
        };
        return this._authhttp.patch(url, params);
    }
}