import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { JobType } from '../../../../../models/job.type';

@Component({
  selector: 'page-job-type-view',
  templateUrl: 'job-type-view.html'
})
export class JobTypeViewPage {
  
  public jobType: JobType;

  constructor(
    params: NavParams
  ) {
    this.jobType = params.get('model');
  }
}
