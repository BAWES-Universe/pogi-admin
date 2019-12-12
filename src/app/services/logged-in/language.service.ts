import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Language } from '../../models/language';

/**
 * Manages Language Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
    public _languageEndpoint: string = "/languages";

    constructor(
        public _authhttp: AuthHttpService,
    ) { }

    /**
     * List languages
     * @returns {Observable<any>}
     */
    list(page: number, keyword: string = ''): Observable<any> {
        let url = this._languageEndpoint + '?page=' + page + '&keyword=' + keyword;
        return this._authhttp.getResponse(url);
    }

    /**
     * Return language detail 
     * @param language_uuid 
     */
    view(language_uuid): Observable<any> {
        let url = this._languageEndpoint + '/' + language_uuid;
        return this._authhttp.get(url);
    }

    /**
    * Create language 
    * @returns {Observable<any>}
    */
    create(language: Language): Observable<any> {
        const url = this._languageEndpoint;
        let params = {
            'name': language.language_name,
            'name_en': language.language_name_en,
            'name_ar': language.language_name_ar
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update language 
    * @returns {Observable<any>}
    */
    update(language: Language): Observable<any> {
        const url = this._languageEndpoint + '/' + language.language_uuid;
        let params = {
            'name_en': language.language_name_en,
            'name_ar': language.language_name_ar
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete language 
    * @returns {Observable<any>}
    */
    delete(language_uuid: string): Observable<any> {
        const url = this._languageEndpoint + '/' + language_uuid;
        return this._authhttp.delete(url);
    }
}