import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//models 
import { EmployerAccessRequest } from "../../models/employer.access.request";


/**
 * Manages EmployerAccessRequestService  Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class EmployerAccessRequestService {
    private _endpoint: string = "/employer-access-requests";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List access requests
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._endpoint + '?expand=employer,agent&page=' + page;
       return this._authhttp.getResponse(url);
   }

    /**
     * View access request
     * @returns {Observable<any>}
     */
    view(request_uuid: string): Observable<any> {
        let url = this._endpoint + '/' + request_uuid + '?expand=employer,agent';
        return this._authhttp.get(url);
    }

    /**
     * @param request
     */
    approve(request: EmployerAccessRequest): Observable<any> {
        const url = this._endpoint + '/' + request.request_uuid;
        return this._authhttp.patch(url,[]);
    }
}