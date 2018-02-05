import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';

//services
import { AuthHttpService } from './authhttp.service';

//Models
import { Student } from '../../models/student';

/**
 * Manages Student Functionality on the server
 */
@Injectable()
export class StudentService {
    private _endpoint: string = "/students";

    constructor(
        private _authHttp: AuthHttpService,
    ) { }

    /**
     * List Students
     * @returns {Observable<any>}
     */
    list(page: number, urlParams = ''): Observable<any> {
        let url = this._endpoint + '?expand=city,studentEducations,studentExperiences,studentTags,questionAnswers&page=' + page + urlParams;
        return this._authHttp.getResponse(url);
    }

    /**
     * student detail
     * @param {Student} student
     * @returns {Observable<any>}
     */
    detail(student: Student): Observable<any> {
        let url = this._endpoint + '/' + student.student_id + '?expand=city,studentEducations,studentExperiences,studentTags,questionAnswers';
        return this._authHttp.get(url);
    }

    /**
     * unblock student
     * @param { Student } student
     * @returns { Observable<any> }
     */
    unblock(student: Student): Observable<any> {
        let url = this._endpoint + '/unblock/' + student.student_id;
        return this._authHttp.get(url);
    }
    
    /**
     * block student
     * @param { Student } student
     * @returns { Observable<any> }
     */
    block(student: Student): Observable<any> {
        let url = this._endpoint + '/block/' + student.student_id;
        return this._authHttp.get(url);
    }

    /**
     * List reported students 
     * @param page 
     */
    listReported(page: number): Observable<any> {
        let url = this._endpoint + '/reported?expand=student,agent';
        return this._authHttp.getResponse(url);
    }

    /**
     * change student status
     * @param {Student} student
     * @param {number} status
     * @returns {Observable<any>}
     */
    changeStatus(student: Student, status: number): Observable<any> {

        let url = this._endpoint + '/status-change/' + student.student_id;
        return this._authHttp.patch(url, {
            'status': status
        });
    }

    /**
     * Synchronize jobs with algolia 
     * @param offset 
     * @param limit 
     */
    synch(offset: number, limit: number): Observable<any> {
        let url = this._endpoint + '/synch?offset=' + offset + '&limit=' + limit;
        return this._authHttp.get(url);
    }
}
