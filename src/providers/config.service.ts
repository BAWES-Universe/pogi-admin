import { Injectable } from '@angular/core';

import { Platform } from 'ionic-angular';

/*
  Handles all Environment-based config
*/
@Injectable()
export class ConfigService {

  // Endpoint Urls
  public apiBaseUrl: string;

  // Name of the environment currently loaded
  public loadedEnvName;
  // List of environments available
  public environmentList: {
      envName: string,
      apiEndpoint: string,
      environmentName: string
  }[] = [
      {
        envName: 'khalid',
        apiEndpoint: 'https://admin.dev.studenthub.co/api/v1',
        environmentName: 'Khalid Dev Server on Local Machine'
      },
      {
        envName: 'saoud',
        apiEndpoint: 'https://admin.dev.studenthub.co/api/v1',
        environmentName: 'Saoud Local Machine'
      },
      {
        envName: 'krushn',
        apiEndpoint: 'http://localhost:8888/pogi/admin/web/v1',
        environmentName: 'Krushn Local Machine'
      },
      {
        envName: 'anil',
        apiEndpoint: 'http://localhost/bewas/pogi/pogi/admin/web/v1',
        environmentName: 'Anil Local Machine'
      },
      {
        envName: 'prod',
        apiEndpoint: 'https://admin.studenthub.co/v1',
        environmentName: 'Production Server'
      },
      {
        envName: 'dev',
        apiEndpoint: 'https://admin.dev.studenthub.co/api/v1',
        environmentName: 'Dev Server'
      },
      {
        envName: 'dev-withoutsentry',
        apiEndpoint: 'https://admin.dev.studenthub.co/api/v1',
        environmentName: 'Dev Server without sentry'
      }
  ];

    /**
   * Be sure to set NODE_ENV to the envName configured in environments
   * to load its configuration on Ionic serve / build or any other command
   *
   * eg: export NODE_ENV=prod && ionic serve
   */
  constructor(public platform: Platform) {
    // Process variable set from "export NODE_ENV='khalid'" in console
    let envConfig = this.getEnvironmentVars(process.env.NODE_ENV);

    // Set base API endpoint based on env config
    this.apiBaseUrl = envConfig.apiEndpoint;
  }

  /**
   * Give environment name you want config array from
   * Returns environment data
   * @param  {[type]} envNameToLoad [description]
   * @return {[type]}            [description]
   */
  getEnvironmentVars(envNameToLoad = "dev-withoutsentry"){
      // Loop through environment list and return which environment to load
      for(var i = 0; i < this.environmentList.length; i++){
          if(this.environmentList[i].envName == envNameToLoad) {
              this.loadedEnvName = this.environmentList[i].envName;
              return this.environmentList[i];
          }
      }
  }
}
