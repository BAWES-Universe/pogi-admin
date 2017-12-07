import { Component } from '@angular/core';
import { NavController, NavParams, AlertController, LoadingController } from 'ionic-angular';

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
  public totalPage = 0;
  public totalJobs = 0;

  public jobs: Job[];

  public job_status;

  private synchLoader = null;//loader for synchronization

  constructor(
    public navCtrl: NavController,
    public navParams: NavParams,
    public jobService: JobService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
    this.job_status = this.navParams.get('job_status');
  }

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

    this.jobService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalJobs = response.headers.get('X-Pagination-Total-Count');
      this.jobs = response.json();
    },
    error => {},
    () => {loader.dismiss();}
    );
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    return '&job_status=' + this.job_status;    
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

    this.jobService.list(this.currentPage, this.urlParams()).subscribe(response => {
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

  /**
   * Synch job with algolia 
   * @param offset 
   */
  synch(offset = 0) {
    
    let limit = 100;//update this based on server performance and no of jobs 
   
    if(!this.synchLoader)
    {
      this.synchLoader = this._loadingCtrl.create({
        'content': 'Progress: ' + offset + '/' + this.totalJobs + ' Synchronized'
      });
      this.synchLoader.present();
    }    

    //call job service to synch 

    this.jobService.synch(offset, limit).subscribe(result => {

      offset += limit;

      //if more jobs there to synch call function recursively and update loading message 

      if(result.operation == 'success' && offset < this.totalJobs) {
        this.synchLoader.setContent('Progress: ' + offset + '/' + this.totalJobs + ' Synchronized');
        this.synch(offset);
      }
  
      //all job synched 

      if(offset >= this.totalJobs)
      {
        this.synchLoader.dismiss();
        this.synchLoader = null;

        let alert = this._alertCtrl.create({
          title: 'Success',
          subTitle: this.totalJobs + ' Jobs got synchronized',
          buttons: ['Okay']
        });
        alert.present();        
      }
    });
  }
}
