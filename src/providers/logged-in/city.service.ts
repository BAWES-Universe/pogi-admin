import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { City } from '../../models/city';

/**
 * Manages City Functionality on the server
 */
@Injectable()
export class CityService {
    private _cityEndpoint: string = "/cities";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List most searched locations 
     * @param page 
     * @param filterParams 
     */
    listMostSearched(page: number, filterParams): Observable<any> {
        let url = this._cityEndpoint + '/most-searched?expand=country&page=' + page;
 
        if(filterParams.keyword)
         url += '&keyword=' + filterParams.keyword;
 
        return this._authhttp.getResponse(url);
    }

    /**
     * city detail page
     * @param id
     * @returns {Observable<any>}
     */
    detail(id): Observable<any> {
        return this._authhttp.get(this._cityEndpoint + '/'+id+ '?expand=country');
    }

    /**
     * List cities
     * @returns {Observable<any>}
     */
   list(page: number, filterParams): Observable<any> {
       let url = this._cityEndpoint + '?expand=country&page=' + page;

       if(filterParams.keyword)
        url += '&keyword=' + filterParams.keyword;

       return this._authhttp.getResponse(url);
   }
   
    /**
    * Create city 
    * @returns {Observable<any>}
    */
    create(city: City): Observable<any> {
        const url = this._cityEndpoint;
        let params = {
            'name_en' : city.city_name_en,
            'name_ar' : city.city_name_ar,
            'latitude': city.city_latitude,
            'longitude': city.city_longitude,   
            'popularity': city.popularity,        
            'country_uuid': city.country_uuid
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update city 
    * @returns {Observable<any>}
    */
    update(city: City): Observable<any> {
        const url = this._cityEndpoint + '/' + city.city_uuid;
        let params = {
            'name_en' : city.city_name_en,
            'name_ar' : city.city_name_ar,            
            'latitude': city.city_latitude,
            'longitude': city.city_longitude,
            'popularity': city.popularity,
            'country_uuid': city.country_uuid
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete city 
    * @returns {Observable<any>}
    */
    delete(city_uuid: string): Observable<any> {
        const url = this._cityEndpoint + '/' + city_uuid;
        return this._authhttp.delete(url);
    }
}