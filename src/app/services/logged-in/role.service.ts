import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Role } from '../../models/role';

/**
 * Manages Role Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class RoleService {
    private _roleEndpoint: string = "/roles";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List roles
     * @returns {Observable<any>}
     */
    list(page: number, filterParams = null): Observable<any> {
        let url = this._roleEndpoint + '?expand=roleGroup&page=' + page;

        if (filterParams.keyword)
            url += '&keyword=' + filterParams.keyword;

        if (filterParams.data_source)
            url += '&data_source=1';

        return this._authhttp.getResponse(url);
    }

    /**
    * Create role 
    * @returns {Observable<any>}
    */
    create(role: Role): Observable<any> {
        const url = this._roleEndpoint;
        let params = {
            'name_en': role.role_name_en,
            'name_ar': role.role_name_ar,
            'desc_en': role.role_desc_en,
            'desc_ar': role.role_desc_ar,
            'group_uuid': role.role_group_uuid,
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update role 
    * @returns {Observable<any>}
    */
    update(role: Role): Observable<any> {
        const url = this._roleEndpoint + '/' + role.role_uuid;
        let params = {
            'name_en': role.role_name_en,
            'name_ar': role.role_name_ar,
            'desc_en': role.role_desc_en,
            'desc_ar': role.role_desc_ar,
            'group_uuid': role.role_group_uuid,
        };
        return this._authhttp.patch(url, params);
    }

    /**
     * Delete role 
     * @returns {Observable<any>}
     */
    delete(role_uuid: string): Observable<any> {
        const url = this._roleEndpoint + '/' + role_uuid;
        return this._authhttp.delete(url);
    }

    /**
     * View role 
     * @returns {Observable<any>}
     */
    view(role_uuid: string): Observable<any> {
        const url = this._roleEndpoint + '/' + role_uuid;
        return this._authhttp.get(url);
    }
}