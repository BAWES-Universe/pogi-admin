import { Component } from '@angular/core';
import {IonicPage, NavController, NavParams} from 'ionic-angular';

// Models
import { Employer } from '../../../../models/employer';

@IonicPage({
    name: 'employer-view',
    segment: 'employer-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-employer-view',
  templateUrl: 'view.html'
})
export class EmployerViewPage {
  
  public employer: Employer;

  constructor(
    params: NavParams,
    public navCtrl: NavController
  ) {
    this.employer = params.get('model');
  }
  
  /**
   * Employer selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('agent-view', {
     'model': model
    });
  }

  /**
   * Job selected
   */
  jobSelected(model){
    // Load Detail Page
    this.navCtrl.push('job-view', {
     'model': model,
     'job_uuid': model.job_uuid
    });
  }


}
