import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, AlertController, Platform } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
import { environment } from 'src/environments/environment';
//models
import { CandidateReported } from 'src/app/models/candidate.reported';
//services 
import { CommonService } from 'src/app/services/common.service';
import { CandidateService } from 'src/app/services/logged-in/candidate.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';


@Component({
  selector: 'page-candidate-reported-list',
  templateUrl: './candidate-reported-list.page.html',
  styleUrls: ['./candidate-reported-list.page.scss'],
})
@PreLoad('CandidateReportedViewPage')
export class CandidateReportedListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public total = 0;
  public loading: boolean = false;
  public isMobile: boolean = false;
  public candidateReportedListData: CandidateReported[];

  public cloudinaryUrl = environment.cloudinaryUrl;

  constructor(
    public router: Router,
    public toastCtrl: ToastController,
    public alertCtrl: AlertController,
    public commonService: CommonService,
    public imageErrorService: ImageErrorService,
    public candidateService: CandidateService,
    public platform: Platform
  ) {
    this.platform.ready().then(() => {
      if (this.platform.is('mobile')) {
        this.isMobile = true;
      }
    });
  }

  doRefresh(refresher) {
    this.loadData(refresher);
  }

  ngOnInit() { }

  ionViewDidEnter() {
    this.loadData();
  }

  /**
   * load agent list
   */
  loadData(refresher = null) {

    this.currentPage = 1;
    this.candidateReportedListData = [];

    // Load list of agent
    if (!refresher)
      this.loading = true;

    this.candidateService.listReported(this.currentPage).subscribe(response => {
      if (refresher) {
        refresher.complete();
      }
      this.loading = false;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.total = parseInt(response.headers.get('X-Pagination-Total-Count'));
      
      this.candidateReportedListData = response.json();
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

    this.loading = true;

    this.candidateService.listReported(this.currentPage).subscribe(response => {
      for (let candidate of response) {
        this.candidateReportedListData.push(candidate);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * Unblock candidate reported by agent 
   * @param candidateReported 
   */
  async unblock(candidateReported: CandidateReported) {
    this.candidateService.unblock(candidateReported.candidate).subscribe(result => {
      if (result.operation == 'success') {

        this.toastCtrl.create({
          message: result.message,
          duration: 3000
        }).then(toast => toast.present());

        this.loadData();
      }
      else {
        this.alertCtrl.create({
          message: this.commonService.errorMessage(result.message),
          buttons: ['Okay']
        }).then(alert => alert.present());
      }
    });
  }

  /**
   * Block candidate reported by agent 
   * @param candidateReported 
   */
  block(candidateReported: CandidateReported) {
    this.candidateService.block(candidateReported.candidate).subscribe(result => {
      if (result.operation == 'success') {

        this.toastCtrl.create({
          message: result.message,
          duration: 3000
        }).then(toast => toast.present());

        this.loadData();
      }
      else {
        this.alertCtrl.create({
          message: this.commonService.errorMessage(result.message),
          buttons: ['Okay']
        }).then(alert => alert.present());
      }
    });
  }

  /**
   * log image load error on backend 
   * @param candidate 
   */
  onImageLoadError(candidate) {

    this.imageErrorService.create(
      candidate.candidate_uuid,
      candidate.profile_photo,
      'candidate'
    );

    candidate.profile_photo = null;
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['candidate-reported-view', model.candidate_reported_uuid]);
  }
}
