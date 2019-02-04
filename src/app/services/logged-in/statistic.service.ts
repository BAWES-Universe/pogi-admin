import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

//services
import { AuthHttpService } from './authhttp.service';

/**
 * Manages Statistic Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class StatisticService {
    private _endpoint: string = "/statistics";

    constructor(
        private _authHttp: AuthHttpService,
    ) { }

    /**
     * List Candidates
     * @returns {Observable<any>}
     */
    list(): Observable<any> {
       let url = this._endpoint;
       return this._authHttp.get(url);
    }

    /**
     * data to display no of search by location 
     */
    map(): Observable<any> {
        let url = this._endpoint + '/map';
        return this._authHttp.get(url);
    }
}