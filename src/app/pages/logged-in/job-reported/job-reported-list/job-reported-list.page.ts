import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
// services
import { JobService } from 'src/app/services/logged-in/job.service';
import { CommonService } from 'src/app/services/common.service';
// models
import { JobReported } from 'src/app/models/job.reported';


@Component({
    selector: 'page-job-reported-list',
    templateUrl: './job-reported-list.page.html',
    styleUrls: ['./job-reported-list.page.scss'],
})
@PreLoad('JobReportedViewPage')
export class JobReportedListPage implements OnInit {

    public currentPage = 1;
    public totalPage = 0;
  public total = 0;
  public loading = false;

    public jobReportedListData: JobReported[];

    constructor(
        public router: Router,
        public commonService: CommonService,
        public alertCtrl: AlertController,
        public toastCtrl: ToastController,
        public jobService: JobService
    ) { }

    ngOnInit() {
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
            
            this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
            this.total = parseInt(response.headers.get('X-Pagination-Total-Count'));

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
            return infiniteScroll.target.complete();
        }

        this.currentPage++;

        this.jobService.listReported(this.currentPage).subscribe(response => {
          for (const job of response) {
            this.jobReportedListData.push(job);
          }
            infiniteScroll.target.complete();
        });
    }

  /**
   * Close job reported by candidate
   * @param jobReported
   */
    close(jobReported: JobReported) {
        this.jobService.changeStatus(jobReported.job, 2).subscribe(result => {
          if (result.operation == 'success') {
            this.toastCtrl.create({
              message: result.message,
              duration: 3000
            }).then(toast => toast.present());

            this.loadData();
          } else {
            this.alertCtrl.create({
              message: this.commonService.errorMessage(result.message),
              buttons: ['Okay']
            }).then(alert => alert.present());
          }
        });
  }

  remove(jobReported: JobReported) {
    this.jobService.removeReportedJob(jobReported.job_reported_uuid).subscribe(result => {
      if (result.operation == 'success') {
        this.loadData();
      } else {
        this.alertCtrl.create({
          message: this.commonService.errorMessage(result.message),
          buttons: ['Okay']
        }).then(alert => alert.present());
      }
    });
  }

  /**
   * When its selected
     */
    rowSelected(model) {
        this.router.navigate(['job-reported-view', model.job_reported_uuid]);
    }
}
