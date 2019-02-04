import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { JobType } from '../../models/job.type';

/**
 * Manages JobType Functionality on the server
 */
@Injectable({ 
    providedIn: 'root' 
})
export class JobTypeService {
    private _jobTypeEndpoint: string = "/job-types";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * View job type
     * @returns {Observable<any>}
     */
    view(job_type_uuid: string): Observable<any> {
        let url = this._jobTypeEndpoint + '/' + job_type_uuid;
        return this._authhttp.get(url);
    }

    /**
     * List jobTypes
     * @returns {Observable<any>}
     */
    list(page: number): Observable<any> {
        let url = this._jobTypeEndpoint + '?page=' + page;
        return this._authhttp.getResponse(url);
    }

    /**
     * Create jobType 
     * @returns {Observable<any>}
     */
    create(jobType: JobType): Observable<any> {
        const url = this._jobTypeEndpoint;
        let params = {
            'name_en': jobType.job_type_name_en,
            'name_ar': jobType.job_type_name_ar
        };
        return this._authhttp.post(url, params);
    }

    /**
     * Update jobType 
     * @returns {Observable<any>}
     */
    update(jobType: JobType): Observable<any> {
        const url = this._jobTypeEndpoint + '/' + jobType.job_type_uuid;
        let params = {
            'name_en': jobType.job_type_name_en,
            'name_ar': jobType.job_type_name_ar
        };
        return this._authhttp.patch(url, params);
    }

    /**
     * Delete JobType 
     * @returns {Observable<any>}
     */
    delete(job_type_uuid: string): Observable<any> {
        const url = this._jobTypeEndpoint + '/' + job_type_uuid;
        return this._authhttp.delete(url);
    }
}