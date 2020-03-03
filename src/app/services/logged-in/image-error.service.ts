import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {AuthHttpService} from "./authhttp.service";

/**
 * Image Error Functionality on the server
 */
@Injectable({
    providedIn: 'root'
})
export class ImageErrorService {
    public _endpoint: string = "/image-error";

    constructor(
      private _authhttp: AuthHttpService,
    ) { }

    create(uuid: string,image:string,type:string) : Observable<any> {
        let url = this._endpoint;
        let params = {
            'user_uuid' : uuid,
            'user_image' : image,
            'user_type' : type
        };
        return this._authhttp.post(url, params);
    }

  /**
   * List Errors
   * @returns {Observable<any>}
   */
  list(page: number): Observable<any> {
    let url = this._endpoint + '?page=' + page;

    return this._authhttp.getResponse(url);
  }

  /**
   * Delete image error
   * @returns {Observable<any>}
   */
  delete(id: string): Observable<any> {
    const url = this._endpoint + '/' + id;
    return this._authhttp.delete(url);
  }
}
