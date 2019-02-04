import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { PromoCode } from '../../models/promo.code';

/**
 * Manages PromoCode Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class PromoCodeService {
    private _endpoint: string = "/promo-codes";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List PromoCode
     * @returns {Observable<any>}
     */
    list(page: number, keyword: string = ''): Observable<any> {
        let url = this._endpoint + '?page=' + page + '&keyword=' + keyword;
        return this._authhttp.getResponse(url);
    }

    /**
     * Return PromoCode details 
     * @param code_uuid 
     */
    view(code_uuid: string): Observable<any> {
        let url = this._endpoint + '/' + code_uuid;
        return this._authhttp.get(url);
    }

    /**
    * Create PromoCode 
    * @returns {Observable<any>}
    */
    create(promoCode: PromoCode): Observable<any> {
        const url = this._endpoint;
        let params = {
            'code_text': promoCode.code_text,
            'code_max_usage': promoCode.code_max_usage,
            'code_expiry_date': promoCode.code_expiry_date,
            'code_credit': promoCode.code_credit
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update PromoCode 
    * @returns {Observable<any>}
    */
    update(promoCode: PromoCode): Observable<any> {
        const url = this._endpoint + '/' + promoCode.code_uuid;
        let params = {
            'code_text': promoCode.code_text,
            'code_max_usage': promoCode.code_max_usage,
            'code_expiry_date': promoCode.code_expiry_date,
            'code_credit': promoCode.code_credit
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete PromoCode 
    * @returns {Observable<any>}
    */
    delete(code_uuid: string): Observable<any> {
        const url = this._endpoint + '/' + code_uuid;
        return this._authhttp.delete(url);
    }
}