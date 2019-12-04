import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
// services
import { AuthHttpService } from './authhttp.service';
// Models
import { Admin } from '../../models/admin';

/**
 * Manages Admin Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class AdminService {
    public _adminEndpoint = '/admins';

    constructor(
        public _authhttp: AuthHttpService,
    ) { }

    /**
     * detail page
     * @param id
     * @returns {Observable<any>}
     */
    detail(id): Observable<any> {
        return this._authhttp.get(this._adminEndpoint + '/' + id);
    }

    /**
     * List cities
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._adminEndpoint + '?page=' + page;

       return this._authhttp.getResponse(url);
   }

    /**
    * Create admin
    * @returns {Observable<any>}
    */
    create(admin: Admin): Observable<any> {
        const url = this._adminEndpoint;
        const params = {
            'username' : admin.username,
            'email' : admin.email,
            'password': admin.password_hash,
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update admin
    * @returns {Observable<any>}
    */
    update(admin: Admin): Observable<any> {
        const url = this._adminEndpoint + '/' + admin.admin_uuid;
        const params = {
            'username' : admin.username,
            'email' : admin.email,
        };
        return this._authhttp.patch(url, params);
    }

    /**
     * Delete admin
     * @returns {Observable<any>}
     */
    delete(admin_uuid: string): Observable<any> {
        const url = this._adminEndpoint + '/' + admin_uuid;
        return this._authhttp.delete(url);
    }
}
