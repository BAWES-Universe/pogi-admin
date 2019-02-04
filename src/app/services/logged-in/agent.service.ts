import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';


/**
 * Manages Agent Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class AgentService {
    private _agentEndpoint: string = "/agents";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * Return agent list
     * @returns {Observable<any>}
     */
    list(page: number, urlParams = ''): Observable<any> {
        let url = this._agentEndpoint + '?expand=sourceSearch,employers&page=' + page + urlParams;
        return this._authhttp.getResponse(url);
    }

    /**
     * return agent detail
     * @returns {Observable<any>}
     */
    view(agent_uuid: string): Observable<any> {
        let url = this._agentEndpoint + '/' + agent_uuid + '?expand=sourceSearch,employers';
        return this._authhttp.get(url);
    }

    /**
     * change agent status
     * @param status 
     * @param agent_uuid 
     */
    statusChange(agent_uuid: string, status: number): Observable<any> {
        let url = this._agentEndpoint;
        return this._authhttp.patch(url, {
            'status': status,
            'agent_uuid': agent_uuid
        });
    }
}