import { Inject } from '@angular/core';
import { EnvConfig } from '../app/environments/environments.token';
import { IonicErrorHandler } from 'ionic-angular';

import Raven from 'raven-js';

export class SentryErrorHandler extends IonicErrorHandler {

	constructor(@Inject(EnvConfig) public envConfig) {
		super();

		// Initialize error logger with this environment name
		Raven
		    .config('https://f7b4cbcb8d6346239db93142416e9f4b@sentry.io/1231725', {
				environment: this.envConfig.environmentName
			}).install();
	}

	handleError(error) {
        super.handleError(error);

        try {
          Raven.captureException(error.originalError || error);
        }
        catch(e) {
          console.error(e);
        }
    }
}
