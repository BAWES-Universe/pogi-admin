import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
//models
import { JobReported } from 'src/app/models/job.reported';
import { Job } from 'src/app/models/job';
import { Candidate } from 'src/app/models/candidate';
//services
import { JobService } from 'src/app/services/logged-in/job.service';


@Component({
    selector: 'page-job-reported-view',
    templateUrl: './job-reported-view.page.html',
    styleUrls: ['./job-reported-view.page.scss'],
})
export class JobReportedViewPage implements OnInit {

    public job_reported_uuid: string;

    public model: JobReported;

    constructor(
        private loadingCtrl: LoadingController,
        private jobService: JobService,
        private route: ActivatedRoute,
        private router: Router
    ) {
    }

    ngOnInit() {
        //this.model = this.navParams.get('model');
        this.job_reported_uuid = this.route.snapshot.params.get('job_reported_uuid');

        this.loadData();
    }

    /**
     * Load industry detail 
     */
    async loadData() {
        let loader = await this.loadingCtrl.create();
        loader.present();

        this.jobService.viewReported(this.job_reported_uuid).subscribe(data => {
            this.model = data;
            loader.dismiss();
        });
    }

    /**
     * Open job page 
     * @param candidate 
     */
    openJobPage(job: Job) {
        this.router.navigate(['job-view', { job_uuid: job.job_uuid }]);
    }

    /**
     * Open candidate page 
     * @param candidate 
     */
    openCandidatePage(candidate: Candidate) {
        this.router.navigate(['candidate-view', { candidate_uuid: candidate.candidate_uuid }]);
    }
}