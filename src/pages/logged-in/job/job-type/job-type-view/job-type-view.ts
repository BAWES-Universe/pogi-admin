import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { JobType } from '../../../../../models/job.type';

@IonicPage({
    name: 'job-type-view',
    segment: 'job-type-view',
    defaultHistory: [],
    priority: 'low'
})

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
