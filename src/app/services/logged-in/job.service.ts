import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Http, Response } from '@angular/http';
import { take, map } from 'rxjs/operators';
// services
import { AuthHttpService } from './authhttp.service';
// Models
import { Job } from '../../models/job';


/**
 * Manages Job Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class JobService {
  public _endpoint = '/jobs';

    constructor(
        public _http: Http,
        public _authHttp: AuthHttpService,
    ) { }

    /**
     * List jobs
     * @returns {Observable<any>}
     */
    list(page: number, urlParams: string = ''): Observable<any> {
      const url = this._endpoint + '?expand=candidateInvitation,jobType,employer,offices,questions,candidateJobApplications,applicants,payments,location,agent&page=' + page + urlParams;
        return this._authHttp.getResponse(url);
    }

    /**
     * job detail
     * @returns {Observable<any>}
     */
    detail(job_uuid: string): Observable<any> {
      const url = this._endpoint + '/' + job_uuid + '?expand=candidateInvitation,jobType,employer,questions,candidateJobApplications,applicants,payments,location,agent,jobBenefit';
        return this._authHttp.get(url);
    }

  /**
   * update job
   * @param job
   */
    update(job: Job): Observable<any> {
      return this._authHttp.patch(this._endpoint + '/' + job.job_uuid, {
        'job_salary_min' : job.job_salary_min,
        'job_salary_max' : job.job_salary_max,
      });
    }

  /**
   * get short list profile
   * @param page
   * @param job_uuid
   * @param type
   */
    getShortlistedProfile(page: number, job_uuid: string, type: string): Observable<any> {
    const url = this._endpoint + '/track/' + job_uuid + '?expand=city,country&type=' + type + '&page=' + page;
        return this._authHttp.getResponse(url);
    }

  /**
   * Get geolocation by ip address
   */
    getLocationByIp(): Observable<any> {
    const url = 'https://ipinfo.io/json';
        return this._http.get(url)
          .pipe(
            take(1),
            map((res: Response) => res.json())
          );
    }

    /**
     * Return geo location for given city name
     * @returns {Observable<any>}
     */
    getGeolocationByCity(city_name_en: string): Observable<any> {
      const url = 'https://maps.googleapis.com/maps/api/geocode/json?address=' + city_name_en;
        return this._http.get(url)
          .pipe(
            take(1),
            map((res: Response) => res.json())
          );
    }

  /**
   * get job application list
   * @param page
   */
    jobApplicationList(page: number, job_uuid: string, filterParams: string = '') {
    const url = this._endpoint + '/application/' + job_uuid + '?page=' + page + filterParams;
        return this._authHttp.get(url);
    }

  /**
   * track stats
   * @param job_uuid
   */
    trackStats(job_uuid: string): Observable<any> {
        return this._authHttp.get(this._endpoint + '/track-stats/' + job_uuid);
    }

  /**
   * Return statistics data
   * @param employer_uuid
   */
    stats(employer_uuid: string): Observable<any> {
    const url = this._endpoint + '/stats?employer_uuid=' + employer_uuid;
        return this._authHttp.get(url);
    }

  /**
   * List activity
   * @param job_uuid
   */
    listActivity(job_uuid: string): Observable<any> {
    const url = this._endpoint + '/activity?expand=agent,candidate&job_uuid=' + job_uuid;
        return this._authHttp.get(url);
    }

    /**
     * change job status
     * @param {Job} job
     * @param {number} status
     * @returns {Observable<any>}
     */
    changeStatus(job: Job, status: number): Observable<any> {
      const url = this._endpoint + '/status/' + job.job_uuid;
        return this._authHttp.patch(url, {
            'status': status
        });
    }

  /**
   * List reported jobs
   * @param job_reported_uuid
   */
  viewReported(job_reported_uuid: string): Observable<any> {
    const url = this._endpoint + '/view-reported/' + job_reported_uuid + '?expand=job,candidate';
    return this._authHttp.get(url);
  }

  /**
   * remove reported jobs
   * @param job_reported_uuid
   */
  removeReportedJob(job_reported_uuid: string): Observable<any> {
    const url = this._endpoint + '/reported/' + job_reported_uuid;
    return this._authHttp.delete(url);
  }

  /**
   * List reported jobs
   * @param page
   */
  listReported(page: number): Observable<any> {
    const url = this._endpoint + '/reported?expand=job,candidate&page=' + page;
    return this._authHttp.getResponse(url);
  }
}
