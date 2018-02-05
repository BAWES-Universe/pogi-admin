import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';

//services
import { AuthHttpService } from './authhttp.service';

//Models
import { Job } from '../../models/job';

/**
 * Manages Job Functionality on the server
 */
@Injectable()
export class JobService {
    private _endpoint: string = "/jobs";

    constructor(
        private _authHttp: AuthHttpService,
    ) { }

    /**
     * List jobs
     * @returns {Observable<any>}
     */
    list(page: number, urlParams: string = ''): Observable<any> {
        let url = this._endpoint + '?expand=studentInvitation,jobType,studentInvitation,jobType,employer,offices,questions,studentJobApplications,applicants,payments,location,agent&page=' + page + urlParams;
        return this._authHttp.getResponse(url);
    }

    /**
     * job detail
     * @returns {Observable<any>}
     */
    detail(job:Job): Observable<any> {
        let url = this._endpoint +'/'+job.job_id +'?expand=studentInvitation,jobType,studentInvitation,jobType,employer,offices,questions,studentJobApplications,applicants,payments,location,agent,jobBenefit';
        return this._authHttp.get(url);
    }

    /**
     * change job status
     * @param {Job} job
     * @param {number} status
     * @returns {Observable<any>}
     */
    changeStatus(job:Job, status:number): Observable<any> {
        let url = this._endpoint +'/status/'+job.job_id;
        return this._authHttp.patch(url, {
            'status': status
        });
    }

    /**
     * List reported jobs 
     * @param page 
     */
    listReported(page: number): Observable<any> {
        let url = this._endpoint + '/reported?expand=job,student&page=' + page;
        return this._authHttp.getResponse(url);
    }

    /**
     * Synchronize jobs with algolia 
     * @param offset 
     * @param limit 
     */
    synch(offset: number, limit: number): Observable<any> {
        let url = this._endpoint +'/synch?offset=' + offset + '&limit=' + limit;
        return this._authHttp.get(url);
    }
}