import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Agent } from '../../models/agent';

/**
 * Manages Agent Functionality on the server
 */
@Injectable()
export class AgentService {
    private _agentEndpoint: string = "/agents";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List agents
     * @returns {Observable<any>}
     */
   list(page: number): Observable<any> {
       let url = this._agentEndpoint + '?expand=employers&page=' + page;
       return this._authhttp.getResponse(url);
   }
}