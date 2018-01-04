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
            'country_id': city.country_id
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update city 
    * @returns {Observable<any>}
    */
    update(city: City): Observable<any> {
        const url = this._cityEndpoint + '/' + city.city_id;
        let params = {
            'name_en' : city.city_name_en,
            'name_ar' : city.city_name_ar,            
            'latitude': city.city_latitude,
            'longitude': city.city_longitude,
            'popularity': city.popularity,
            'country_id': city.country_id
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete city 
    * @returns {Observable<any>}
    */
    delete(city_id: number): Observable<any> {
        const url = this._cityEndpoint + '/' + city_id;
        return this._authhttp.delete(url);
    }

    /**
     * Synchronize cities with algolia 
     * @param offset 
     * @param limit 
     */
    synch(offset: number, limit: number): Observable<any> {
        let url = this._cityEndpoint +'/synch?offset=' + offset + '&limit=' + limit;
        return this._authhttp.get(url);
    }
}