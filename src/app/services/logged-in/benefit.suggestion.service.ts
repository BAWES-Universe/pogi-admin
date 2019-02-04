import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { BenefitSuggestion } from '../../models/benefit.suggestion';


/**
 * Manages JobType Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class BenefitSuggestionService {
    private _endpoint: string = "/benefit-suggestions";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List benefit suggestion
     * @returns {Observable<any>}
     */
    list(page: number): Observable<any> {
        let url = this._endpoint + '?page=' + page;
        return this._authhttp.getResponse(url);
    }

    /**
     * Return benefit details 
     * @param benefit_suggestion_uuid 
     */
    view(benefit_suggestion_uuid: string): Observable<any> {
        let url = this._endpoint + '/' + benefit_suggestion_uuid;
        return this._authhttp.get(url);
    }

    /**
    * Create BenefitSuggestion
    * @returns {Observable<any>}
    */
    create(benefits: BenefitSuggestion): Observable<any> {
        const url = this._endpoint;
        let params = {
            'benefit_name': benefits.benefit_name,
            'benefit_name_ar': benefits.benefit_name_ar
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update BenefitSuggestion
    * @returns {Observable<any>}
    */
    update(benefits: BenefitSuggestion): Observable<any> {
        const url = this._endpoint + '/' + benefits.benefit_suggestion_uuid;
        let params = {
            'benefit_name': benefits.benefit_name,
            'benefit_name_ar': benefits.benefit_name_ar
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete BenefitSuggestion
    * @returns {Observable<any>}
    */
    delete(benefit_suggestion_uuid: string): Observable<any> {
        const url = this._endpoint + '/' + benefit_suggestion_uuid;
        return this._authhttp.delete(url);
    }
}