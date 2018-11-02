import { Component } from '@angular/core';
import { IonicPage, NavParams, LoadingController, AlertController, ViewController, ModalController, NavController } from 'ionic-angular';
import { Storage } from '@ionic/storage';
// Models
import { Job } from '../../../../../models/job';
import { CandidateTimeline } from '../../../../../models/candidate.timline';
import { JobFilter } from '../../../../../models/job.filter';
// Providers
import { JobService } from '../../../../../providers/logged-in/job.service';
import { CommonService } from '../../../../../providers/common.service';


@IonicPage({
    name: 'job-view',
    segment: 'job-view/:job_uuid',
    priority: 'low'
})
@Component({
    selector: 'page-job-view',
    templateUrl: 'view.html'
})
export class JobViewPage {

    public job_uuid: string;
    public job: Job;

    public jobLoaded: boolean = false;

    public applicantQuery: string = '';
    public sections: string = 'description';
    public candidateTimeline: CandidateTimeline[];
    public loading: boolean = false;
    public noAppliacntsToList: boolean = false;
    public noActivity: boolean = false; 

    public loadingApplicants: boolean = false;
    public currentPageApplicant: number = 0;//algolia use 0 based index 
    public pageCountApplicant: number;

    public stats: any[];

    public filterApplicants: JobFilter = new JobFilter;
    public isFilterApplicantsUsed: boolean = false;

    constructor(
        private params: NavParams,
        private jobService: JobService,
        private commonService: CommonService,
        private _loadingCtrl: LoadingController,
        private _alertCtrl: AlertController,
        private _viewCtrl: ViewController,
        private _modalCtrl: ModalController,
        private navCtrl: NavController,
        private storage: Storage
    ) {
        this.job = this.params.get('model');
        this.job_uuid = this.params.get('job_uuid');
    }

    ionViewDidLoad() {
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
        this.navCtrl.push('payment-view', { 
            payment_uuid: payment.payment_uuid
        });
    }

    /**
     * Show filte rpage to select filter params for applicants 
     */
    showApplicantFilter() {
        this.filterApplicants.title = 'Search applicants';

        let model = this._modalCtrl.create('applicant-filter', this.filterApplicants);
        model.onDidDismiss(response => {

            if (!response)
                return null;

            //reset page on filter update 
            this.currentPageApplicant = 0;
            this.job.applicants = [];

            this.filterApplicants = response;//set applicant's filter 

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
        //reset page on filter update 
        this.currentPageApplicant = 0;//algolia use 0 based pagination 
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
            this.navCtrl.push('track', {
                'job_uuid': this.job.job_uuid,
                'type': page
            });
        }
    }

    /**
     * track stats
     * @param page 
     */
    loadTrackStats() {
        let loader = this._loadingCtrl.create();
        loader.present();

        this.jobService.trackStats(this.job.job_uuid).subscribe(response => {
            this.stats = response;
        },
            error => { },
            () => {
                loader.dismissAll();
            });
    }

    /**
     * load applicants
     */
    loadApplicants() {

        this.noAppliacntsToList = false;
        
        if (this.currentPageApplicant == 0)
            this.job.applicants = [];

        let params = this.urlParamsForApplicants();

        this.loadingApplicants = true;

        this.jobService.jobApplicationList(this.currentPageApplicant, this.job.job_uuid, params).subscribe(response => {

            this.loadingApplicants = false;

            for (let applicant of response.hits) {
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

            for (let major of this.filterApplicants.majorSelected) {
                url += '&majors[]=' + major.major_name_en;
                this.isFilterApplicantsUsed = true;
            }
        }

        if (this.filterApplicants.countrySelected) {

            for (let country of this.filterApplicants.countrySelected) {
                this.isFilterApplicantsUsed = true;
                url += '&countries[]=' + country.country_uuid;
            }
        }

        if (this.filterApplicants.tagSelected) {

            for (let tag of this.filterApplicants.tagSelected) {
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
            return infiniteScroll.complete();
        }

        if (this.currentPageApplicant >= this.pageCountApplicant) {
            return infiniteScroll.complete();
        }

        this.currentPageApplicant += 1;

        this.loadApplicants();

        infiniteScroll.complete();
    }

    /**
     * Close job
     * @param job 
     */
    closeJob(job: Job) {

        let loader = this._loadingCtrl.create();
        loader.present();
        
        let confirm = this._alertCtrl.create({
            title: 'Unpublish Job?',
            message: 'Are you sure you want to Unpublish this job?',
            buttons: [
                {
                    text: 'Yes',
                    handler: () => {
                        this.jobService.changeStatus(this.job, 2).subscribe(jsonResp => {

                            if (jsonResp.operation == 'error') {
                                let alert = this._alertCtrl.create({
                                    title: 'Error!',
                                    subTitle: jsonResp.message,
                                    buttons: ['OK']
                                });
                                alert.present();
                            }

                            if (jsonResp.operation == 'success') {
                                this._alertCtrl.create({
                                    title: 'Error!',
                                    message: this.commonService.errorMessage(jsonResp.message),
                                    subTitle: jsonResp.message,
                                    buttons: ['OK']
                                }).present();
                            }
                            this.dismiss();
                        },
                            error1 => {},
                            ()=>{loader.dismissAll();}
                        );
                    }
                },
                {
                    text: 'No',
                    handler: () => {
                        loader.dismissAll();
                    }
                }
            ]
        });
        confirm.present();
    }

    dismiss() {
        this._viewCtrl.dismiss();
    }
}
