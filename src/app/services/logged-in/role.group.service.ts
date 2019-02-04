import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { RoleGroup } from '../../models/role.group';

/**
 * Manages RoleGroup Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class RoleGroupService {
    private _roleGroupEndpoint: string = "/role-groups";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List roles
     * @returns {Observable<any>}
     */
    list(page: number): Observable<any> {
        let url = this._roleGroupEndpoint + '?expand=roles&page=' + page;
        return this._authhttp.getResponse(url);
    }

    /**
     * View role group
     * @returns {Observable<any>}
     */
    view(role_group_uuid: string): Observable<any> {
        let url = this._roleGroupEndpoint + '/' + role_group_uuid + '?expand=roles';
        return this._authhttp.get(url);
    }

    /**
    * Create role 
    * @returns {Observable<any>}
    */
    create(role: RoleGroup): Observable<any> {
        const url = this._roleGroupEndpoint;
        let params = {
            'name_en': role.role_group_name_en,
            'name_ar': role.role_group_name_ar,
            'desc_en': role.role_group_desc_en,
            'desc_ar': role.role_group_desc_ar,
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update role 
    * @returns {Observable<any>}
    */
    update(role: RoleGroup): Observable<any> {
        const url = this._roleGroupEndpoint + '/' + role.role_group_uuid;
        let params = {
            'name_en': role.role_group_name_en,
            'name_ar': role.role_group_name_ar,
            'desc_en': role.role_group_desc_en,
            'desc_ar': role.role_group_desc_ar,
        };
        return this._authhttp.patch(url, params);
    }

    /**
     * Delete role group
     * @returns {Observable<any>}
     */
    delete(role_group_uuid: string): Observable<any> {
        const url = this._roleGroupEndpoint + '/' + role_group_uuid;
        return this._authhttp.delete(url);
    }
}