import { Injectable, state } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';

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
   list(page: number, urlParams = ''): Observable<any> {
       let url = this._agentEndpoint + '?expand=employers&page=' + page + urlParams;
       return this._authhttp.getResponse(url);
   }

   /**
    * change agent status
    * @param status 
    * @param agent_uuid 
    */
   statusChange(agent_uuid: string, status: number): Observable<any> {
        let url = this._agentEndpoint;
        return this._authhttp.patch(url,{
            'status':status,
            'agent_uuid':agent_uuid
        });
    }
}