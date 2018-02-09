import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';

/**
 * Manages Employer Functionality on the server
 */
@Injectable()
export class EmployerService {
    private _employerEndpoint: string = "/employers";

    constructor(private _authhttp: AuthHttpService) { }

    /**
     * List Employer
     * @returns {Observable<any>}
     */
    list(page: number, filterParams = ''): Observable<any> {
        let url = this._employerEndpoint + '?expand=adminAgent,industry,city,jobs,office,childAgentDetail&page=' + page + filterParams;
        return this._authhttp.getResponse(url);
    }

    /**
     * Detail Employer
     * @returns {Observable<any>}
     */
    detail(employer_id): Observable<any> {
        let url = this._employerEndpoint + '/' + employer_id + '?+expand=adminAgent,childAgentDetail,industry,city,jobs,office';
        return this._authhttp.getResponse(url);
    }

    /**
     * Synchronize employers with algolia 
     * @param offset 
     * @param limit 
     */
    synch(offset: number, limit: number): Observable<any> {
        let url = this._employerEndpoint + '/synch?offset=' + offset + '&limit=' + limit;
        return this._authhttp.get(url);
    }
}