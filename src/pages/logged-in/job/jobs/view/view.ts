import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';

// Models
import { Job } from '../../../../../models/job';

@Component({
  selector: 'page-job-view',
  templateUrl: 'view.html'
})
export class JobViewPage {
  
  public job: Job;

  constructor(
    params: NavParams
  ) {
    this.job = params.get('model');
  }
}
