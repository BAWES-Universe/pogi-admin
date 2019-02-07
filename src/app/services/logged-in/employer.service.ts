import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
import { Employer } from 'src/app/models/employer';

/**
 * Manages Employer Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class EmployerService {
    public _employerEndpoint: string = "/employers";

    constructor(public _authhttp: AuthHttpService) { }
 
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

    /**
    * Update EmployerReachOutLimit 
    * @returns {Observable<any>}
    */
   updateEmployerReachOutLimit(employer: Employer): Observable<any> {
    const url = this._employerEndpoint + '/' + employer.employer_uuid;
    let params = {
        'employer_reach_out_limit': employer.employer_reach_out_limit
    };

    console.log('URL-> '+JSON.stringify(url));return;
    
    return this._authhttp.patch(url, params);
}

}