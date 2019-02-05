import { Injectable } from '@angular/core';

/**
 * Define global functions 
 */
@Injectable({ providedIn: 'root' })
export class CommonService {
 
    /**
     * json to string error message 
     * @param message 
     */
    errorMessage(message): string {
        
        if (message instanceof String) 
        {
            return message + '';
		}

        let a = [];

        for (let i in message) {

            if (!Array.isArray(message[i])) {
                a.push(message[i]);
                continue;
            }

            for (let j of message[i]) {
                a.push(j);
            }
        }

        return a.join('<br />');
    }
}