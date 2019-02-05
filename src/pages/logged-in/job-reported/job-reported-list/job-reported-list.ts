import { Component } from '@angular/core';
import {ToastController, NavController, IonicPage, AlertController} from 'ionic-angular';
// Providers
import { JobService } from '../../../../providers/logged-in/job.service';
// Models
import { JobReported } from '../../../../models/job.reported';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'job-reported-list',
    segment: 'job-reported-list',
    defaultHistory: [],
    priority: 'low'
})
@Component({
    selector: 'page-job-reported-list',
    templateUrl: 'job-reported-list.html'
})
export class JobReportedListPage {

    public currentPage = 1;
    public totalPage = 0;
    public total = 0;
    public loading: boolean = false;

    public jobReportedListData: JobReported[];

    constructor(
        public navCtrl: NavController,
        private commonService: CommonService,
        private alertCtrl: AlertController,
        public toastCtrl: ToastController,
        public jobService: JobService
    ) { }

    ionViewDidLoad() {
        this.loadData();
    }

    /**
     * load agent list
     */
    loadData() {

        this.currentPage = 1;
        this.jobReportedListData = [];

        // Load list of agent
        this.loading = true;
        this.jobService.listReported(this.currentPage).subscribe(response => {
            this.loading = false;
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
            this.total = response.headers.get('X-Pagination-Total-Count');
            this.jobReportedListData = response.json();
        },
            () => {
                this.loading = false;
            });
    }

    /**
     * Infinite scroll functionality
     * @param infiniteScroll 
     */
    doInfinite(infiniteScroll) {

        if (this.currentPage == this.totalPage) {
            return infiniteScroll.complete();
        }

        this.currentPage++;

        this.jobService.listReported(this.currentPage).subscribe(response => {
            for (let job of response) {
                this.jobReportedListData.push(job);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Close job reported by candidate 
     * @param jobReported 
     */
    close(jobReported: JobReported) {
        this.jobService.changeStatus(jobReported.job, 2).subscribe(result => {
            if (result.operation == 'success') {
                let toast = this.toastCtrl.create({
                    message: result.message,
                    duration: 3000
                });
                toast.present();

                this.loadData();
            } else {
                this.alertCtrl.create({
                    message: this.commonService.errorMessage(result.message),
                    buttons: ['Okay']
                }).present();
            }
        });
    } 

    /**
     * When its selected
     */
    rowSelected(model) {
        this.navCtrl.push('job-reported-view', { 
            'model': model,
            'job_reported_uuid': model.job_reported_uuid 
        })
    }
}
