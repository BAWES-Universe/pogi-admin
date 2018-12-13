import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
import {EmployerAccessRequest} from "../../models/employer.access.request";
//Models
// import { EmployerAccessRequest } from '../../models/employer.access.request';

/**
 * Manages EmployerAccessRequestService  Functionality on the server
 */
@Injectable()
export class EmployerAccessRequestService {
    private _endpoint: string = "/employer-access-requests";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List EmployerPlaceholder
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._endpoint + '?expand=employer,agent&page=' + page;
       return this._authhttp.getResponse(url);
   }

    /**
     * @param request
     */
    approve(request: EmployerAccessRequest): Observable<any> {
        const url = this._endpoint + '/' + request.request_uuid;
        return this._authhttp.patch(url,[]);
    }
}