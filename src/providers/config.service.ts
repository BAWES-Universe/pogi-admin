import { Injectable, Inject } from '@angular/core';

import { Platform } from 'ionic-angular';

import { EnvConfig } from '../app/environments/environments.token';
/*
  Handles all Environment-based config
*/
@Injectable()
export class ConfigService {

  // Endpoint Urls
  public apiBaseUrl: string;

    /**
   * Be sure to set NODE_ENV to the envName configured in environments
   * to load its configuration on Ionic serve / build or any other command
   * 
   * eg: export NODE_ENV=prod && ionic serve
   */
  constructor(public platform: Platform, @Inject(EnvConfig) public envConfig) {
    console.log("Loaded Environment: " + this.envConfig.environmentName);

    // Set base API endpoint based on env config
    this.apiBaseUrl = this.envConfig.apiEndpoint;
  }
}
