import { Component } from '@angular/core';
import {ToastController, NavController, IonicPage, Platform, AlertController} from 'ionic-angular';
// Providers
import { CandidateService } from '../../../../providers/logged-in/candidate.service';
// Models
import { CandidateReported } from '../../../../models/candidate.reported';
import { CommonService } from '../../../../providers/common.service';

@IonicPage({
    name: 'candidate-reported-list',
    segment: 'candidate-reported-list',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-candidate-reported-list',
  templateUrl: 'candidate-reported-list.html'
})
export class CandidateReportedListPage {

  public currentPage = 1;
  public totalPage = 0;
  public total = 0;
  public loading:boolean = false;
  public isMobile: boolean = false;
  public candidateReportedListData: CandidateReported[];

  constructor(
    public navCtrl: NavController,
    public toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private commonService: CommonService,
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

  ionViewDidLoad() {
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
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.total = response.headers.get('X-Pagination-Total-Count');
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

    if(this.currentPage == this.totalPage)
    {
        return infiniteScroll.complete();
    }

    this.currentPage++;

    this.candidateService.listReported(this.currentPage).subscribe(response => {
      for(let candidate of response) {
        this.candidateReportedListData.push(candidate);
      }
      infiniteScroll.complete();
    });
  }

  
  /**
   * Unblock candidate reported by agent 
   * @param candidateReported 
   */
  unblock(candidateReported: CandidateReported) {
    this.candidateService.unblock(candidateReported.candidate).subscribe(result => {
      if(result.operation == 'success') {
        let toast = this.toastCtrl.create({
          message: result.message,
          duration: 3000
        });
        toast.present();

        this.loadData();        
      } 
      else 
      {
        this.alertCtrl.create({
          message: this.commonService.errorMessage(result.message),
          buttons: ['Okay']
        }).present();
      }
    }); 
  }

  /**
   * Block candidate reported by agent 
   * @param candidateReported 
   */
  block(candidateReported: CandidateReported) {
    this.candidateService.block(candidateReported.candidate).subscribe(result => {
      if(result.operation == 'success') {
        let toast = this.toastCtrl.create({
          message: result.message,
          duration: 3000
        });
        toast.present();

        this.loadData();        
      } 
      else 
      {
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
  rowSelected(model){
    this.navCtrl.push('candidate-reported-view', { 
      'model': model,
      'candidate_reported_uuid': model.candidate_reported_uuid 
    });
  }
}
