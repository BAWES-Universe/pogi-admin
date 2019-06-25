import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Conversation } from '../../models/conversation';

/**
 * Manages Conversation Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class ConversationService {
    public _conversationEndpoint: string = "/conversations";

    constructor(
        public _authhttp: AuthHttpService,
    ) { }

    /**
     * List countries with pagination
     * @returns {Observable<any>}
     */
    list(page: number, keyword = ''): Observable<any> {
        let url = this._conversationEndpoint + '?page=' + page + '&expand=recentEmail,applicationTrack,candidate&keyword=' + keyword;
        return this._authhttp.getResponse(url);
    }
    
    /**
     * Return conversation detail 
     * @returns {Observable<any>}
     */
    emails(conversation_uuid: string): Observable<any> {
        let url = this._conversationEndpoint + '/emails/' + conversation_uuid + '?expand=candidate,agent,emailAttachments';
        return this._authhttp.get(url);
    }
}