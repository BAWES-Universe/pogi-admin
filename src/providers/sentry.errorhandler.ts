import { Inject } from '@angular/core';
import { EnvConfig } from '../app/environments/environments.token';
import { IonicErrorHandler } from 'ionic-angular';

import Raven from 'raven-js';

export class SentryErrorHandler extends IonicErrorHandler {

	// Should we log to sentry or not?
	public sentryLoggingEnabled = false;

	// Array of environments to log
	public environmentsLogged: string[] = ["Dev Server"];

	constructor(@Inject(EnvConfig) public envConfig) {
		super();

		// Enable sentry logging if current environment is in list of environments to log
		if(this.environmentsLogged.indexOf(this.envConfig.environmentName) > -1) {
			// Enable sentry logging
			this.sentryLoggingEnabled = true;

			// Initialize error logger with this environment name
			Raven
			    .config('https://f7b4cbcb8d6346239db93142416e9f4b@sentry.io/1231725', {
					environment: this.envConfig.environmentName
				}).install();
		}
	}

	handleError(error) {
        super.handleError(error);

		// Exit function if sentry logging is not enabled
		if(!this.sentryLoggingEnabled) return;

		// Capture error through Sentry
        try {
          Raven.captureException(error.originalError || error);
        }
        catch(e) {
          console.error(e);
        }
    }
}
