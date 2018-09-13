import { Injectable } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import { Events } from 'ionic-angular';
import { Storage } from '@ionic/storage';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/first';
import 'rxjs/add/operator/map';
//Services
import { ConfigService } from './config.service';

/*
  Handles all Auth functions
*/
@Injectable()
export class AuthService {

  public isLoggedIn = false;

  // Logged in agent details
  private _accessToken;

  private _urlBasicAuth: string = "/auth/login";
  private _urlRequestResetPassword: string = "/auth/request-reset-password";
  private _urlUpdatePassword: string = "/auth/update-password";
  constructor(
    private _http: Http,
    private _config: ConfigService,
    private _storage: Storage,
    private _events: Events,
  ) { }

  /**
   * Check internet connection 
   */
  onlineCheck() {
    let url = 'https://ipinfo.io/json';

    let xhr = new XMLHttpRequest();
    return new Promise((resolve, reject) => {
        xhr.onload = () => {
            resolve(true);
        };
        xhr.onerror = (e) => {
          console.log(e);
            reject(false);
        };
        xhr.open('GET', url, true);
        xhr.send();
    });
  }
  
  /**
   * Logs a user out by setting logged in to false and clearing token from storage
   * @param {string} [reason]
   */
  logout(reason?: string) {
    // Remove from Storage then process logout
    this._accessToken = null;
    this._storage.clear().then(() => {
      this._events.publish('user:logout', reason ? reason : false);
    });

    localStorage.clear();
  }

  /**
   * Set initial config 
   */
  load() {

    const promises = [
      this._storage.get('pogi-admin-bearer'),
    ];

    return Promise.all(promises)
      .then(data => {

        if (data[0]) {
          return this.setAccessToken(data[0]);
        }
        else {
          return this.logout('error with store variables');
        }
      });
  }

  /**
   * Set the access token
   */
  setAccessToken(token: string) {

    this._accessToken = token;

    // Save to Storage 
    this._storage.set('pogi-admin-bearer', token);

    // Log User In by Triggering Event that Access Token has been Set
    this._events.publish('user:login');
  }

  /**
   * Get Access Token from Service or LocalStorage
   * @returns {string} token
   */
  getAccessToken() {

    // Return Access Token if set already
    if (this._accessToken) {
      return this._accessToken;
    }

    this._storage.get('pogi-admin-bearer').then(results => {
      if (results)
        this.setAccessToken(results);
      else
        this.logout('token not found');
    });

    // No Access Token Available
    return this._accessToken;
  }

  /**
   * Basic auth, exchanges access details for a bearer access token to use in
   * subsequent requests.
   * @param  {string} email
   * @param  {string} password
   */
  basicAuth(email: string, password: string): Observable<any> {
    // Add Basic Auth Header with Base64 encoded email and password
    const authHeader = new Headers();
    authHeader.append("Authorization", "Basic " + btoa(`${email}:${password}`));

    const url = this._config.apiBaseUrl + this._urlBasicAuth;

    return this._http.get(url, {
      headers: authHeader
    })
      .catch((err) => this._handleError(err))
      .first()
      .map((res: Response) => res.json());
  }

  /**
   * reset password
   * @param {string} email
   * @returns {Observable<any>}
   */
  requestResetPassword(email: string) {
    const url = this._config.apiBaseUrl + this._urlRequestResetPassword;
    const headers = new Headers({ 'Content-Type': 'application/json' });
    return this._http.post(url, JSON.stringify({
      'email': email
    }), { headers: headers })
      .catch((err) => this._handleError(err))
      .first()
      .map((res: Response) => res.json());
  }

  /**
   * update password
   * @param params
   * @returns {Observable<any>}
   */
  updatePassword(params) {
    const url = this._config.apiBaseUrl + this._urlUpdatePassword;
    const headers = new Headers({ 'Content-Type': 'application/json' });
    return this._http.patch(url, params, { headers: headers })
      .catch((err) => this._handleError(err))
      .first()
      .map((res: Response) => res.json());
  }

  /**
   * Handles Caught Errors from All Authorized Requests Made to Server
   * @returns {Observable} 
   */
  private _handleError(error: any): Observable<any> {
    let errMsg = (error.message) ? error.message :
      error.status ? `${error.status} - ${error.statusText}` : 'Server error';

    // Handle Bad Requests
    // This error usually appears when agent attempts to handle an 
    // account that he's been removed from assigning
    if (error.status === 400) {
      this._events.publish("accountAssignment:removed");
      return Observable.empty<Response>();
    }

    // Handle No Internet Connection Error
    if (error.status == 0) {
      this._events.publish("internet:offline");
      //this._auth.logout("Unable to connect to Plugn servers. Please check your internet connection.");
      return Observable.empty<Response>();
    }

    // Handle Expired Session Error
    if (error.status === 401) {
      this.logout('Session expired, please log back in.');
      return Observable.empty<Response>();
    }

    // Handle internal server error - 500  
    if (error.status === 500) {
      this._events.publish("error:500");
      return Observable.empty<Response>();
    }

    // Handle page not found - 404 error 
    if (error.status === 404) {
      this._events.publish("error:404")
      return Observable.empty<Response>();
    }

    alert(JSON.stringify(error));

    alert("Error: " + errMsg);

    return Observable.throw(errMsg);
  }
}
