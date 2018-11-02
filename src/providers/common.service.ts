import { Injectable } from '@angular/core';

/**
 * Define global functions 
 */
@Injectable()
export class CommonService {
 
    /**
     * json to string error message 
     * @param message 
     */
    errorMessage(message) {
        
        let str = '';

        if (message instanceof String) 
        {
            return '<p>' + message + '</p>';
		}

        for (let i in message) {

            if (!Array.isArray(message[i])) {
                str += message[i] + ' \n';
                continue;
            }

            for (let j of message[i]) {
                str += j + ' \n';
            }
        }

        return str;
    }
}