import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { DegreeGroup } from '../../models/degree.group';

/**
 * Manages DegreeGroup Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class DegreeGroupService {
    private _degreeGroupEndpoint: string = "/degree-groups";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List degrees
     * @returns {Observable<any>}
     */
    list(page: number): Observable<any> {
        let url = this._degreeGroupEndpoint + '?expand=degrees&page=' + page;
        return this._authhttp.getResponse(url);
    }

    /**
     * View degree group
     * @returns {Observable<any>}
     */
    view(degree_group_uuid: string): Observable<any> {
        let url = this._degreeGroupEndpoint + '/' + degree_group_uuid + '?expand=degrees';
        return this._authhttp.get(url);
    }

    /**
    * Create degree 
    * @returns {Observable<any>}
    */
    create(degree: DegreeGroup): Observable<any> {
        const url = this._degreeGroupEndpoint;
        let params = {
            'name_en': degree.degree_group_name_en,
            'name_ar': degree.degree_group_name_ar,
            'sort_order': degree.degree_group_sort_order
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update degree 
    * @returns {Observable<any>}
    */
    update(degree: DegreeGroup): Observable<any> {
        const url = this._degreeGroupEndpoint + '/' + degree.degree_group_uuid;
        let params = {
            'name_en': degree.degree_group_name_en,
            'name_ar': degree.degree_group_name_ar,
            'sort_order': degree.degree_group_sort_order
        };
        return this._authhttp.patch(url, params);
    }
}