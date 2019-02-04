import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Conclusion } from '../../models/conclusion';

/**
 * Manages Conclusion Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class ConclusionService {
    private _conclusionEndpoint: string = "/conclusions";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List conclusions with pagination
     * @returns {Observable<any>}
     */
    list(page: number, keyword = ''): Observable<any> {
        let url = this._conclusionEndpoint + '?page=' + page + '&expand=conclusionTags&query=' + keyword;
        return this._authhttp.getResponse(url);
    }
    
    /**
     * Return conclusion detail
     * @returns {Observable<any>}
     */
    view(conclusion_uuid: string): Observable<any> {
        let url = this._conclusionEndpoint + '/' + conclusion_uuid + '?expand=conclusionTags';
        return this._authhttp.get(url);
    }

    /**
    * Create conclusion 
    * @returns {Observable<any>}
    */
    create(conclusion: Conclusion): Observable<any> {
        const url = this._conclusionEndpoint;
        let params = {
            'title': conclusion.conclusion_title,
            'description': conclusion.conclusion_description,
            'operator': conclusion.conclusion_operator,
            'tags': conclusion.conclusionTags,
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update conclusion 
    * @returns {Observable<any>}
    */
    update(conclusion: Conclusion): Observable<any> {
        const url = this._conclusionEndpoint + '/' + conclusion.conclusion_uuid;
        let params = {
            'title': conclusion.conclusion_title,
            'description': conclusion.conclusion_description,
            'operator': conclusion.conclusion_operator,
            'tags': conclusion.conclusionTags,
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete conclusion 
    * @returns {Observable<any>}
    */
    delete(conclusion_uuid: string): Observable<any> {
        const url = this._conclusionEndpoint + '/' + conclusion_uuid;
        return this._authhttp.delete(url);
    }
}