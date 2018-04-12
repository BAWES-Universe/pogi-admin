import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { University } from '../../models/university';

/**
 * Manages University Functionality on the server
 */
@Injectable()
export class UniversityService {
    private _urlEndpoint: string = "/universities";

    constructor(
        private _authHttp: AuthHttpService,
    ) { }

    /**
     * List Universities
     * @returns {Observable<any>}
     */
   list(page: number, filterParams = null): Observable<any> {
       let url = this._urlEndpoint + '?expand=student,studentEducationsCount&page=' + page;
       
       if(filterParams.keyword)
        url += '&keyword=' + filterParams.keyword;

       if(filterParams.data_source)
        url += '&data_source=1';

       return this._authHttp.getResponse(url);
   }
   
    /**
    * Create University
    * @returns {Observable<any>}
    */
    create(university: University): Observable<any> {
        const url = this._urlEndpoint;
        let params = {
            'university_name_en' : university.university_name_en,
            'university_name_ar' : university.university_name_ar,
            'university_domain' : university.university_domain,
            'university_website' : university.university_website,
            'university_country': university.university_country
        };
        return this._authHttp.post(url, params);
    }

    /**
    * Update University
    * @returns {Observable<any>}
    */
    update(university: University): Observable<any> {
        const url = this._urlEndpoint + '/' + university.university_uuid;
        let params = {
            'university_name_en' : university.university_name_en,
            'university_name_ar' : university.university_name_ar,
            'university_domain' : university.university_domain,
            'university_website' : university.university_website,
            'university_country': university.university_country
        };
        return this._authHttp.patch(url, params);
    }

    /**
     * Publish university 
     * @param university 
     */
    publish(university): Observable<any> {
        const url = this._urlEndpoint + '/publish/' + university.university_uuid;
        return this._authHttp.patch(url, {});
    }

    /**
     * Group universities 
     * @param universities 
     * @param newUniversity 
     */
    group(universities: University[], newUniversity: University): Observable<any> {
        const url = this._urlEndpoint + '/group';
        
        let university_uuids = []; 
        for(let university of universities) {
            university_uuids.push(university.university_uuid);
        }

        let params = {
            universities: university_uuids,
            newUniversity: newUniversity.university_uuid
        }
        return this._authHttp.post(url, params);
    }

    /**
    * Delete University
    * @returns {Observable<any>}
    */
    remove(university: University): Observable<any> {
        const url = this._urlEndpoint + '/' + university.university_uuid;
        return this._authHttp.delete(url);
    }
}