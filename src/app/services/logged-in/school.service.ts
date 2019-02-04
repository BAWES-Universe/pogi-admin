import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { School } from '../../models/school';

/**
 * Manages School Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class SchoolService {
    private _urlEndpoint: string = "/schools";

    constructor(
        private _authHttp: AuthHttpService,
    ) { }

    /**
     * List Schools
     * @returns {Observable<any>}
     */
    list(page: number, filterParams = null): Observable<any> {
        let url = this._urlEndpoint + '?expand=candidate,candidateEducationsCount&page=' + page;

        if (filterParams.keyword)
            url += '&keyword=' + filterParams.keyword;

        if ([0, 1].indexOf(filterParams.data_source) > -1)
            url += '&data_source=' + filterParams.data_source;

        return this._authHttp.getResponse(url);
    }

    /**
    * View School detail 
    * @returns {Observable<any>}
    */
    view(school_uuid: string): Observable<any> {
        let url = this._urlEndpoint + '/' + school_uuid + '?expand=candidate,candidateEducationsCount';
        return this._authHttp.get(url);
    }

    /**
    * Create University
    * @returns {Observable<any>}
    */
    create(school: School): Observable<any> {
        const url = this._urlEndpoint;
        let params = {
            'name_en': school.name_en,
            'name_ar': school.name_ar,
            'domain': school.domain,
            'website': school.website,
            'country': school.country
        };
        return this._authHttp.post(url, params);
    }

    /**
    * Update School
    * @returns {Observable<any>}
    */
    update(school: School): Observable<any> {
        const url = this._urlEndpoint + '/' + school.school_uuid;
        let params = {
            'name_en': school.name_en,
            'name_ar': school.name_ar,
            'domain': school.domain,
            'website': school.website,
            'country': school.country
        };
        return this._authHttp.patch(url, params);
    }

    /**
     * Publish school
     * @param school
     */
    publish(school): Observable<any> {
        const url = this._urlEndpoint + '/publish/' + school.school_uuid;
        return this._authHttp.patch(url, {});
    }

    /**
     * Group universities
     * @param {School[]} schools
     * @param {School} newSchool
     * @returns {Observable<any>}
     */
    group(schools: School[], newSchool: School): Observable<any> {
        const url = this._urlEndpoint + '/group';

        let school_uuids = [];
        for (let school of schools) {
            school_uuids.push(school.school_uuid);
        }

        let params = {
            schools: school_uuids,
            newSchool: newSchool.school_uuid
        };
        return this._authHttp.post(url, params);
    }

    /**
     * Delete School
     * @param {School} school
     * @returns {Observable<any>}
     */
    remove(school: School): Observable<any> {
        const url = this._urlEndpoint + '/' + school.school_uuid;
        return this._authHttp.delete(url);
    }
}