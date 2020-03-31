import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
// services
import { AuthHttpService } from './authhttp.service';
// Models
import { Candidate } from '../../models/candidate';

/**
 * Manages Candidate Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class CandidateService {
  public _endpoint = '/candidates';

  constructor(
    public _authHttp: AuthHttpService,
  ) {
  }

  /**
   * List Candidates
   * @returns {Observable<any>}
   */
  list(page: number, urlParams = ''): Observable<any> {
    const url = this._endpoint + '?expand=city,nationality,candidateLanguages,candidateSkills,candidateEducations,candidateExperiences,candidateTags,candidateConclusions,questionAnswers&page=' + page + urlParams;
    return this._authHttp.getResponse(url);
  }

  /**
   * Load Candidates with basic detail
   * @returns {Observable<any>}
   */
  basicDetailList(page: number, urlParams = ''): Observable<any> {
    const url = this._endpoint + '?page=' + page + urlParams;
    return this._authHttp.getResponse(url);
  }

  /**
   * candidate detail
   * @param {Candidate} candidate
   * @returns {Observable<any>}
   */
  detail(candidate: Candidate): Observable<any> {
    const url = this._endpoint + '/' + candidate.candidate_uuid + '?expand=city,nationality,candidateLanguages,candidateSkills,candidateEducations,candidateExperiences,candidateTags,candidateConclusions,questionAnswers';
    return this._authHttp.get(url);
  }

  /**
   * candidate basic detail
   * @param {Candidate} candidate
   * @returns {Observable<any>}
   */
  basicDetail(candidate: Candidate): Observable<any> {
    const url = this._endpoint + '/' + candidate.candidate_uuid;
    return this._authHttp.get(url);
  }

  /**
   * unblock candidate
   * @param { Candidate } candidate
   * @returns { Observable<any> }
   */
  unblock(candidate: Candidate): Observable<any> {
    const url = this._endpoint + '/unblock/' + candidate.candidate_uuid;
        return this._authHttp.get(url);
    }

    /**
     * block candidate
     * @param { Candidate } candidate
     * @returns { Observable<any> }
     */
    block(candidate: Candidate): Observable<any> {
      const url = this._endpoint + '/block/' + candidate.candidate_uuid;
        return this._authHttp.get(url);
    }


  /**
   * List reported candidates
   * @param page
   */
    listReported(page: number): Observable<any> {
    const url = this._endpoint + '/reported?expand=candidate,agent';
        return this._authHttp.getResponse(url);
    }

    /**
     * return job seeking preference
     */
    getJobSeekingPref(candidate_uuid): Observable<any> {
      const url = this._endpoint + '/job-seeking-pref/' + candidate_uuid;
        return this._authHttp.get(url);
    }

    /**
     * detail of reported candidate
     * @param uuid
     * @returns {Observable<any>}
     * @constructor
     */
    detailReported(uuid): Observable<any> {
      const url = this._endpoint + '/reported/' + uuid + '?expand=candidate,agent';
        return this._authHttp.get(url);
    }

    /**
     * change candidate status
     * @param {Candidate} candidate
     * @param {number} status
     * @returns {Observable<any>}
     */
    changeStatus(candidate: Candidate, status: number): Observable<any> {

      const url = this._endpoint + '/status-change/' + candidate.candidate_uuid;
        return this._authHttp.patch(url, {
            'status': status
        });
    }

  /**
   * Delete candidate
   * @returns {Observable<any>}
   */
    delete(candidate_uuid: Candidate): Observable<any> {
        const url = this._endpoint + '/' + candidate_uuid;
        return this._authHttp.delete(url);
    }
}
