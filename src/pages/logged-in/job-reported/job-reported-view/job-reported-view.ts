import { Component } from '@angular/core';
import { NavParams, NavController, IonicPage, LoadingController, PopoverController } from 'ionic-angular';
// Pages
import { CandidateViewPage } from '../../candidate/view/view';
import { JobViewPage } from '../../job/jobs/view/view';
// Models
import { JobReported } from '../../../../models/job.reported';
import { Job } from '../../../../models/job';
import { Candidate } from '../../../../models/candidate';
//Services 
import { JobService } from '../../../../providers/logged-in/job.service';


@IonicPage({
    name: 'job-reported-view',
    segment: 'job-reported-view/:job_reported_uuid',
    defaultHistory: [],
    priority: 'low'
})  
@Component({
    selector: 'page-job-reported-view',
    templateUrl: 'job-reported-view.html'
})
export class JobReportedViewPage {

    public job_reported_uuid: string; 
    public model: JobReported;

    constructor(
        private loadingCtrl: LoadingController,
        private jobService: JobService, 
        public navCtrl: NavController,
        public navParams: NavParams
    ) {
        this.model = this.navParams.get('model');
        this.job_reported_uuid = this.navParams.get('job_reported_uuid');
    }

    ionViewDidLoad() {
        if (!this.model)
            this.loadData();
    }

    /**
     * Load industry detail 
     */
    loadData() {
        let loader = this.loadingCtrl.create();
        loader.present();

        this.jobService.viewReported(this.job_reported_uuid).subscribe(data => {
            this.model = data;
            loader.dismissAll();
        });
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