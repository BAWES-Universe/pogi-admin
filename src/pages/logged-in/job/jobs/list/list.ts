import { Component } from '@angular/core';
import { NavController, LoadingController } from 'ionic-angular';

// Pages
import { JobViewPage } from '../view/view';

// Providers
import { JobService } from '../../../../../providers/logged-in/job.service';

// Models
import { Job } from '../../../../../models/job';

@Component({
  selector: 'page-job-list',
  templateUrl: 'list.html'
})
export class JobListPage {

  public currentPage:number = 1;

  public jobs: Job[];

  constructor(
    public navCtrl: NavController,
    public jobService: JobService,
    private _loadingCtrl: LoadingController,
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load major list
   * @param page 
   */
  loadData(page: number) {
    // Load list of major
    let loader = this._loadingCtrl.create();
    loader.present();
    this.jobService.list(page).subscribe(response => {
      this.currentPage = page;
      this.jobs = response;
    },
    error => {},
    () => {loader.dismiss();}
    );
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    this.currentPage++;

    this.jobService.list(this.currentPage).subscribe(response => {
      for(let job of response) {
        this.jobs.push(job);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(JobViewPage, {
      'model': model
    });
  }

}
