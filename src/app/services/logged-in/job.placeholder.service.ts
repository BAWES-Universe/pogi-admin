import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { JobPlaceholder } from '../../models/job.placeholder';

/**
 * Manages JobPlaceholder Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class JobPlaceholderService {
    private _endpoint: string = "/job-placeholders";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List JobPlaceholder
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._endpoint + '?page=' + page;
       return this._authhttp.getResponse(url);
   }
   
    /**
    * Create JobPlaceholder
    * @returns {Observable<any>}
    */
    create(jobPlaceholder: JobPlaceholder): Observable<any> {
        const url = this._endpoint;
        let params = {
            'keyword' : jobPlaceholder.keyword,
            'language' : jobPlaceholder.language
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update JobPlaceholder
    * @returns {Observable<any>}
    */
    update(jobPlaceholder: JobPlaceholder): Observable<any> {
        const url = this._endpoint + '/' + jobPlaceholder.job_placeholder_uuid;
        let params = {
            'keyword' : jobPlaceholder.keyword,
            'language' : jobPlaceholder.language
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete JobType 
    * @returns {Observable<any>}
    */
    delete(job_placeholder_uuid: string): Observable<any> {
        const url = this._endpoint + '/' + job_placeholder_uuid;
        return this._authhttp.delete(url);
    }
}