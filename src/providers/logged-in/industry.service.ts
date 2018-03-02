import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Industry } from '../../models/industry';

/**
 * Manages Industry Functionality on the server
 */
@Injectable()
export class IndustryService {

    private _industryEndpoint: string = "/industries";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List industrys
     * @returns {Observable<any>}
     */
   list(page: number, keyword: string = ''): Observable<any> {
       let url = this._industryEndpoint + '?page=' + page + '&keyword=' + keyword;
       return this._authhttp.getResponse(url);
   }
   
    /**
    * Create industry 
    * @returns {Observable<any>}
    */
    create(industry: Industry): Observable<any> {
        const url = this._industryEndpoint;
        let params = {
            'name_en' : industry.industry_name_en,
            'name_ar' : industry.industry_name_ar,
            'icon'    : industry.industry_icon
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
            'name_en' : industry.industry_name_en,
            'name_ar' : industry.industry_name_ar,
            'icon'    : industry.industry_icon
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete industry 
    * @returns {Observable<any>}
    */
    delete(industry_uuid: number): Observable<any> {
        const url = this._industryEndpoint + '/' + industry_uuid;
        return this._authhttp.delete(url);
    }
}