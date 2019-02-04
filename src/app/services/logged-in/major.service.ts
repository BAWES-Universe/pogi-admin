import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Major } from '../../models/major';

/**
 * Manages Major Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class MajorService {
    private _majorEndpoint: string = "/majors";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List majors
     * @returns {Observable<any>}
     */
    list(page: number, filterParams = null): Observable<any> {
       let url = this._majorEndpoint + '?page=' + page;
       
       if(filterParams.keyword)
        url += '&keyword=' + filterParams.keyword;

       if(filterParams.data_source)
        url += '&data_source=1';

       return this._authhttp.getResponse(url);
    }

    /**
     * View major details 
     * @param major_uuid 
     */
    view(major_uuid): Observable<any> {
        const url = this._majorEndpoint + '/' + major_uuid;
        return this._authhttp.get(url);
    }

    /**
     * Publish major
     * @param major
     */
    publish(major): Observable<any> {
        const url = this._majorEndpoint + '/publish/' + major.major_uuid;
        return this._authhttp.patch(url, {});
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
        const url = this._majorEndpoint + '/' + major.major_uuid;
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
    delete(major_uuid: string): Observable<any> {
        const url = this._majorEndpoint + '/' + major_uuid;
        return this._authhttp.delete(url);
    }
}