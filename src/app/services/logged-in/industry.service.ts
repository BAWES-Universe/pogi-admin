import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Industry } from '../../models/industry';

/**
 * Manages Industry Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class IndustryService {

    private _industryEndpoint: string = "/industries";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List industries
     * @returns {Observable<any>}
     */
    list(page: number, keyword: string = ''): Observable<any> {
        let url = this._industryEndpoint + '?page=' + page + '&keyword=' + keyword;
        return this._authhttp.getResponse(url);
    }
    
    /**
     * Return industry detail 
     * @returns { Observable<any> }
     */
    view(industry_uuid: string): Observable<any> {
        let url = this._industryEndpoint + '/' + industry_uuid;
        return this._authhttp.get(url);
    }

    /**
    * Create industry 
    * @returns {Observable<any>}
    */
    create(industry: Industry): Observable<any> {
        const url = this._industryEndpoint;
        let params = {
            'name_en': industry.industry_name_en,
            'name_ar': industry.industry_name_ar
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update industry 
    * @returns {Observable<any>}
    */
    update(industry: Industry): Observable<any> {
        const url = this._industryEndpoint + '/' + industry.industry_uuid;
        let params = {
            'name_en': industry.industry_name_en,
            'name_ar': industry.industry_name_ar
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete industry 
    * @returns {Observable<any>}
    */
    delete(industry_uuid: string): Observable<any> {
        const url = this._industryEndpoint + '/' + industry_uuid;
        return this._authhttp.delete(url);
    }
}