import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { EmployerPlaceholder } from '../../models/employer.placeholder';

/**
 * Manages EmployerPlaceholder Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class EmployerPlaceholderService {
    private _endpoint: string = "/employer-placeholders";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List EmployerPlaceholder
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._endpoint + '?page=' + page;
       return this._authhttp.getResponse(url);
   }
   
    /**
    * Create EmployerPlaceholder
    * @returns {Observable<any>}
    */
    create(EmployerPlaceholder: EmployerPlaceholder): Observable<any> {
        const url = this._endpoint;
        let params = {
            'keyword' : EmployerPlaceholder.keyword,
            'language' : EmployerPlaceholder.language
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update EmployerPlaceholder
    * @returns {Observable<any>}
    */
    update(employerPlaceholder: EmployerPlaceholder): Observable<any> {
        const url = this._endpoint + '/' + employerPlaceholder.employer_placeholder_uuid;
        let params = {
            'keyword' : employerPlaceholder.keyword,
            'language' : employerPlaceholder.language
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete EmployerType 
    * @returns {Observable<any>}
    */
    delete(employer_placeholder_uuid: string): Observable<any> {
        const url = this._endpoint + '/' + employer_placeholder_uuid;
        return this._authhttp.delete(url);
    }
}