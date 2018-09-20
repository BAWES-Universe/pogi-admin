import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Country } from '../../models/country';

/**
 * Manages Country Functionality on the server
 */
@Injectable()
export class CountryService {
    private _countryEndpoint: string = "/countries";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List all countries
     * @returns {Observable<any>}
     */
    listAll(): Observable<any> {
        let url = this._countryEndpoint + '/list-all';
        return this._authhttp.get(url);
    }

    /**
     * List countries with pagination
     * @returns {Observable<any>}
     */
    list(page: number, keyword = null): Observable<any> {
        let url = this._countryEndpoint + '?page=' + page + '&keyword=' + keyword;
        return this._authhttp.getResponse(url);
    }
    
    /**
     * Return country detail 
     * @returns {Observable<any>}
     */
    view(country_uuid: string): Observable<any> {
        let url = this._countryEndpoint + '/' + country_uuid;
        return this._authhttp.get(url);
    }

    /**
    * Create country 
    * @returns {Observable<any>}
    */
    create(country: Country): Observable<any> {
        const url = this._countryEndpoint;
        let params = {
            'name_en': country.country_name_en,
            'name_ar': country.country_name_ar,
            'country_uuid': country.country_uuid
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update country 
    * @returns {Observable<any>}
    */
    update(country: Country): Observable<any> {
        const url = this._countryEndpoint + '/' + country.country_uuid;
        let params = {
            'name_en': country.country_name_en,
            'name_ar': country.country_name_ar,
            'country_uuid': country.country_uuid
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete country 
    * @returns {Observable<any>}
    */
    delete(country_uuid: string): Observable<any> {
        const url = this._countryEndpoint + '/' + country_uuid;
        return this._authhttp.delete(url);
    }
}