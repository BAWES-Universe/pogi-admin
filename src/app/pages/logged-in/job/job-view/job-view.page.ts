import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
// services
import { JobService } from 'src/app/services/logged-in/job.service';
import { CommonService } from 'src/app/services/common.service';
// models
import { CandidateTimeline } from 'src/app/models/candidate.timline';
import { JobFilter } from 'src/app/models/job.filter';
import { Job } from 'src/app/models/job';
// pages
import { ApplicantFilterPage } from '../applicant-filter/applicant-filter.page';
import { PreLoad } from 'src/app/util/preLoad';


@Component({
    selector: 'page-job-view',
    templateUrl: './job-view.page.html',
    styleUrls: ['./job-view.page.scss'],
})
@PreLoad('JobTrackPage')
export class JobViewPage implements OnInit {

    public job_uuid: string;
    public job: Job;

    public jobLoaded = false;

    public applicantQuery = '';
    public sections = 'description';
    public candidateTimeline: CandidateTimeline[];
    public loading = false;
    public noAppliacntsToList = false;
    public noActivity = false;

    public loadingApplicants = false;
    public currentPageApplicant = 0; // algolia use 0 based index
    public pageCountApplicant: number;

    public stats: any[];

    public filterApplicants: JobFilter = new JobFilter;
    public isFilterApplicantsUsed = false;
    public min_sal = 0;
    public max_sal = 0;

    constructor(
        public router: Router,
        public route: ActivatedRoute,
        public jobService: JobService,
        public commonService: CommonService,
        public _loadingCtrl: LoadingController,
        public _alertCtrl: AlertController,
        public _modalCtrl: ModalController,
        public storage: Storage
    ) { }

    ngOnInit() { }

    ionViewDidEnter() {
        // this.job = this.params.get('model');
        this.job_uuid = this.route.snapshot.paramMap.get('job_uuid');

        this.storage.ready().then(_ => {
            this.loadDetail();

            if (this.sections == 'applicants') {
                this.loadApplicants();
            }
        });
    }

    /**
     * load data
     * @param page
     * @param job_uuid
     */
    loadDetail() {
        this.jobService.detail(this.job_uuid).subscribe(response => {
            this.job = response;

            this.stats = response.trackStats;

            this.jobLoaded = true;
        });
    }

    /**
     * View payment detail
     * @param payment
     */
    viewPaymentDetail(payment) {
        this.router.navigate(['payment-view', payment.payment_uuid]);
    }

    /**
     * Show filte rpage to select filter params for applicants
     */
    async showApplicantFilter() {
        this.filterApplicants.title = 'Search applicants';

        const model = await this._modalCtrl.create({
            component: ApplicantFilterPage,
            componentProps: this.filterApplicants
        });
        model.onDidDismiss().then(e => {

            if (!e) {
                return null;
            }

            // reset page on filter update
            this.currentPageApplicant = 0;
            this.job.applicants = [];

            this.filterApplicants = e.data; // set applicant's filter

            this.loadApplicants();
        });
        model.present();
    }

    /**
     * Search applicants
     * @param ev
     */
    onApplicantSearch(ev: any) {
        this.noAppliacntsToList = false;
        // reset page on filter update
        this.currentPageApplicant = 0; // algolia use 0 based pagination
        this.job.applicants = [];
        this.filterApplicants.query = ev.target.value;
        this.loadApplicants();
    }

    /**
     * Load data based on segment selected
     * @param event
     */
    segmentChanged(event) {
        if (this.sections == 'track') {
            this.loadTrackStats();
        } else if (this.sections == 'activity') {
            this.listActivity();
        }
    }

    /**
     * List job activity
     */
    listActivity() {
        this.loading = true;
        this.jobService.listActivity(this.job.job_uuid).subscribe(response => {
            this.loading = false;
            this.candidateTimeline = response;

            if (this.candidateTimeline.length == 0) {
                this.noActivity = true;
            }
        },
            error => { this.loading = false; }
        );
    }

    /**
     * show track page
     */
    showTrackPage(page, total) {
        if (parseInt(total) > 0) {
            this.router.navigate(['track', {
                'job_uuid': this.job.job_uuid,
                'type': page
            }]);
        }
    }

    /**
     * track stats
     * @param page
     */
    async loadTrackStats() {
        const loader = await this._loadingCtrl.create();
        loader.present();

        this.jobService.trackStats(this.job.job_uuid).subscribe(response => {
            this.stats = response;
        },
            error => { },
            () => {
                loader.dismiss();
            });
    }

    /**
     * load applicants
     */
    loadApplicants() {

        this.noAppliacntsToList = false;

        if (this.currentPageApplicant == 0) {
            this.job.applicants = [];
        }

        const params = this.urlParamsForApplicants();

        this.loadingApplicants = true;

        this.jobService.jobApplicationList(this.currentPageApplicant, this.job.job_uuid, params).subscribe(response => {

            this.loadingApplicants = false;

            for (const applicant of response.hits) {
                this.job.applicants.push(applicant);
            }

            this.currentPageApplicant = response.page;
            this.pageCountApplicant = response.nbPages;

            if (this.job.applicants.length == 0) {
                this.noAppliacntsToList = true;
            }
        },
            error => {
                this.loadingApplicants = false;
            });
    }

    /**
     * Filter params for applicants
     */
    urlParamsForApplicants() {
        let url = '';
        this.isFilterApplicantsUsed = false;

        if (this.filterApplicants.query) {
            url += '&query=' + this.filterApplicants.query;
            this.isFilterApplicantsUsed = true;
        }

        if ([0, 1, 2].indexOf(this.filterApplicants.gender) > -1) {
            url += '&gender=' + this.filterApplicants.gender;
            this.isFilterApplicantsUsed = true;
        }

        if (this.filterApplicants.latitude && this.filterApplicants.longitude) {
            url += '&latitude=' + this.filterApplicants.latitude + '&longitude=' + this.filterApplicants.longitude;
            this.isFilterApplicantsUsed = true;
        }

        if (this.filterApplicants.distanceFrom) {
            url += '&distanceFrom=' + this.filterApplicants.distanceFrom;
            this.isFilterApplicantsUsed = true;
        }

        if (this.filterApplicants.distanceTo) {
            url += '&distanceTo=' + this.filterApplicants.distanceTo;
            this.isFilterApplicantsUsed = true;
        }

        if (this.filterApplicants.majorSelected) {

            for (const major of this.filterApplicants.majorSelected) {
                url += '&majors[]=' + major.major_name_en;
                this.isFilterApplicantsUsed = true;
            }
        }

        if (this.filterApplicants.countrySelected) {

            for (const country of this.filterApplicants.countrySelected) {
                this.isFilterApplicantsUsed = true;
                url += '&countries[]=' + country.country_uuid;
            }
        }

        if (this.filterApplicants.tagSelected) {

            for (const tag of this.filterApplicants.tagSelected) {
                url += '&tags[]=' + tag.tag_name_en;
                this.isFilterApplicantsUsed = true;
            }
        }
        return url;
    }

    /**
     * Load more applicants on scroll down
     * @param infiniteScroll
     */
    doInfiniteApplicants(infiniteScroll) {

        if (this.sections != 'applicants') {
            return infiniteScroll.target.complete();
        }

        if (this.currentPageApplicant >= this.pageCountApplicant) {
            return infiniteScroll.target.complete();
        }

        this.currentPageApplicant += 1;

        this.loadApplicants();

        infiniteScroll.target.complete();
    }

    /**
     * Close job
     * @param job
     */
    async closeJob(job: Job) {
        const confirm = await this._alertCtrl.create({
            header: 'Unpublish Job?',
            message: 'Are you sure you want to Unpublish this job?',
            buttons: [
                {
                    text: 'Yes',
                    handler: () => this.deleteConfirmed(job)
                },
                {
                    text: 'No'
                }
            ]
        });
        confirm.present();
    }

    /**
     * on delete confirmed
     * @param job
     */
    async deleteConfirmed(job) {

        const loader = await this._loadingCtrl.create();
        loader.present();

        this.jobService.changeStatus(this.job, 2).subscribe(jsonResp => {

            if (jsonResp.operation == 'error') {
                this._alertCtrl.create({
                    header: 'Error!',
                    message: jsonResp.message,
                    buttons: ['OK']
                }).then(alert => alert.present());
            }

            if (jsonResp.operation == 'success') {
                this._alertCtrl.create({
                    header: 'Error!',
                    message: this.commonService.errorMessage(jsonResp.message),
                    subHeader: jsonResp.message,
                    buttons: ['OK']
                }).then(alert => alert.present());
            }

            this.dismiss();
        }, error => {
        }, () => {
            loader.dismiss();
        });
    }

    dismiss() {
        this._modalCtrl.dismiss();
    }

  /**
   * update job
   */
  async update() {
      const loader = await this._loadingCtrl.create();
      loader.present();

      if (this.job.job_uuid) {
        this.jobService.update(this.job).subscribe(jsonResponse => {
          loader.dismiss();
            this._alertCtrl.create({
              message: this.commonService.errorMessage(jsonResponse.message),
              buttons: ['Ok']
            }).then(prompt => prompt.present());
        }, _ => {}
        , () => {
          loader.dismiss();
        });
      }
    }
}
