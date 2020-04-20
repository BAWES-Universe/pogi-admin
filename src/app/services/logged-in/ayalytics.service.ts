import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
//services
import {AuthHttpService} from './authhttp.service';

/**
 * Manages Payment Functionality on the server
 */
@Injectable({providedIn: 'root'})
export class AnalyticsService {
  public _paymentEndpoint: string = "/analytics";


  constructor(
    public _authHttp: AuthHttpService,
  ) {
  }

  jobViewList(page: number, urlParams = ''): Observable<any> {
    let url = this._paymentEndpoint + '/job-view-list?expand=job,candidate&page=' + page + urlParams;
    return this._authHttp.getResponse(url);
  }

  jobImpressionList(page: number, urlParams = ''): Observable<any> {
    let url = this._paymentEndpoint + '/job-impression-list?expand=job,candidate&page=' + page + urlParams;
    return this._authHttp.getResponse(url);
  }

  sourceViewList(page: number, urlParams = ''): Observable<any> {
    let url = this._paymentEndpoint + '/source-view-list?expand=agent,employer,candidate&page=' + page + urlParams;
    return this._authHttp.getResponse(url);
  }

  sourceImpressionList(page: number, urlParams = ''): Observable<any> {
    let url = this._paymentEndpoint + '/source-impression-list?expand=agent,employer,candidate&page=' + page + urlParams;
    return this._authHttp.getResponse(url);
  }

  emptyJobImpressionTable() {
    let url = this._paymentEndpoint + '/job-impression-empty';
    return this._authHttp.delete(url);
  }

  emptyJobViewTable() {
    let url = this._paymentEndpoint + '/job-view-empty';
    return this._authHttp.delete(url);
  }

  emptySourceImpressionTable() {
    let url = this._paymentEndpoint + '/source-impression-empty';
    return this._authHttp.delete(url);
  }

  emptySourceViewTable() {
    let url = this._paymentEndpoint + '/source-view-empty';
    return this._authHttp.delete(url);
  }
}
