import { Component } from '@angular/core';
import {NavParams, NavController, IonicPage} from 'ionic-angular';
// Pages
import { CandidateViewPage } from '../../candidate/view/view';
import { JobViewPage } from '../../job/jobs/view/view';
// Models
import { JobReported } from '../../../../models/job.reported';
import { Job } from '../../../../models/job';
import { Candidate } from '../../../../models/candidate';

@IonicPage({
    name: 'job-reported-view',
    segment: 'job-reported-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-job-reported-view',
  templateUrl: 'job-reported-view.html'
})
export class JobReportedViewPage {

    public model: JobReported;

    constructor(
        public navCtrl: NavController,
        public navParams: NavParams
    ) {
        this.model = this.navParams.get('model');
    }

    /**
     * Open job page 
     * @param candidate 
     */
    openJobPage(job: Job) {
        this.navCtrl.push(JobViewPage, { model: job });
    }

    /**
     * Open candidate page 
     * @param candidate 
     */
    openCandidatePage(candidate: Candidate) {
        this.navCtrl.push(CandidateViewPage, { model: candidate });
    }
}