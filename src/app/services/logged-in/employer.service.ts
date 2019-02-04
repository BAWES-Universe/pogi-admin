import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';

/**
 * Manages Employer Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class EmployerService {
    private _employerEndpoint: string = "/employers";

    constructor(private _authhttp: AuthHttpService) { }
 
    /**
     * List Employer
     * @returns {Observable<any>}
     */
    list(page: number, filterParams = ''): Observable<any> {
        let url = this._employerEndpoint + '?expand=sourceSearch,ownerAgent,adminAgent,childAgentDetail,industry,city,jobs&page=' + page + filterParams;
        return this._authhttp.getResponse(url);
    }

    /**
     * Detail Employer
     * @returns {Observable<any>}
     */
    detail(employer_uuid): Observable<any> {
        let url = this._employerEndpoint + '/' + employer_uuid + '?expand=sourceSearch,ownerAgent,adminAgent,childAgentDetail,industry,city,jobs';
        return this._authhttp.get(url);
    }
}