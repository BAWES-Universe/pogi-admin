import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Tag } from '../../models/tag';

/**
 * Manages Tag Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class TagService {
    private _tagEndpoint: string = "/tags";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List tags
     * @returns {Observable<any>}
     */
    list(page: number, keyword: string = ''): Observable<any> {
        let url = this._tagEndpoint + '?page=' + page + '&keyword=' + keyword;
        return this._authhttp.getResponse(url);
    }

    /**
     * Return tag details 
     * @param tag_uuid 
     */
    view(tag_uuid: string): Observable<any> {
        let url = this._tagEndpoint + '/' + tag_uuid;
        return this._authhttp.get(url);
    }

    /**
    * Create tag 
    * @returns {Observable<any>}
    */
    create(tag: Tag): Observable<any> {
        const url = this._tagEndpoint;
        let params = {
            'name_en': tag.tag_name_en,
            'description': tag.tag_description
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update tag 
    * @returns {Observable<any>}
    */
    update(tag: Tag): Observable<any> {
        const url = this._tagEndpoint + '/' + tag.tag_uuid;
        let params = {
            'name_en': tag.tag_name_en,
            'description': tag.tag_description
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete tag 
    * @returns {Observable<any>}
    */
    delete(tag_uuid: string): Observable<any> {
        const url = this._tagEndpoint + '/' + tag_uuid;
        return this._authhttp.delete(url);
    }
}