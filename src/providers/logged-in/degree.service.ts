import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Degree } from '../../models/degree';

/**
 * Manages Degree Functionality on the server
 */
@Injectable()
export class DegreeService {
    private _degreeEndpoint: string = "/degrees";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List degrees
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._degreeEndpoint + '?page=' + page;
       return this._authhttp.getResponse(url);
   }
   
    /**
    * Create degree 
    * @returns {Observable<any>}
    */
    create(degree: Degree): Observable<any> {
        const url = this._degreeEndpoint;
        let params = {
            'name_en' : degree.degree_name_en,
            'name_ar' : degree.degree_name_ar,
            'sort_order': degree.degree_sort_order
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update degree 
    * @returns {Observable<any>}
    */
    update(degree: Degree): Observable<any> {
        const url = this._degreeEndpoint + '/' + degree.degree_uuid;
        let params = {
            'name_en' : degree.degree_name_en,
            'name_ar' : degree.degree_name_ar,
            'sort_order': degree.degree_sort_order
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete degree 
    * @returns {Observable<any>}
    */
    delete(degree_uuid: string): Observable<any> {
        const url = this._degreeEndpoint + '/' + degree_uuid;
        return this._authhttp.delete(url);
    }
}