import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Major } from '../../models/major';

/**
 * Manages Major Functionality on the server
 */
@Injectable()
export class MajorService {
    private _majorEndpoint: string = "/majors";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List majors
     * @returns {Observable<any>}
     */
   list(page: number, keyword: string = ''): Observable<any> {
       let url = this._majorEndpoint + '?page=' + page + '&keyword=' + keyword;
       return this._authhttp.getResponse(url);
   }
   
    /**
    * Create major 
    * @returns {Observable<any>}
    */
    create(major: Major): Observable<any> {
        const url = this._majorEndpoint;
        let params = {
            'name_en' : major.major_name_en,
            'name_ar' : major.major_name_ar
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update major 
    * @returns {Observable<any>}
    */
    update(major: Major): Observable<any> {
        const url = this._majorEndpoint + '/' + major.major_id;
        let params = {
            'name_en' : major.major_name_en,
            'name_ar' : major.major_name_ar
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete major 
    * @returns {Observable<any>}
    */
    delete(major_id: number): Observable<any> {
        const url = this._majorEndpoint + '/' + major_id;
        return this._authhttp.delete(url);
    }

    /**
     * Synchronize majors with algolia 
     * @param offset 
     * @param limit 
     */
    synch(offset: number, limit: number): Observable<any> {
        let url = this._majorEndpoint +'/synch?offset=' + offset + '&limit=' + limit;
        return this._authhttp.get(url);
    }
}