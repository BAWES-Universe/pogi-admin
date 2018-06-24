import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController } from 'ionic-angular';
//service
import { JobService } from '../../../../../providers/logged-in/job.service';

/**
 * Page to list applicants by type(e.g., shortlisted, rejected,... etc)
 */
@IonicPage({
  name: 'track',
  segment: 'track/:job_uuid/:type',
  defaultHistory: ['job-list'],
  priority: 'low'
})
@Component({
  selector: 'page-track-list',
  templateUrl: 'track.html'
})
export class TrackPage {

  public pageCount = 0;
  public currentPage = 1;
  
  public shorlisted: any[];
  public job_uuid: string;
  public type: string;

  public noCandidates: boolean = false;

  public loading: boolean = false; 
  
  constructor(
    private _params: NavParams,
  	public jobService: JobService,
    public _viewCtrl: ViewController,
    public navCtrl: NavController
  ) {
    this.job_uuid = this._params.get('job_uuid');
    this.type = this._params.get('type');
  }

  ionViewDidLoad() {    
      this.loadDetail(this.currentPage);
  }

  /**
   * load data
   * @param page 
   */
  loadDetail(page: number) {
    this.loading = true;

    this.jobService.getShortlistedProfile(page, this.job_uuid, this.type).subscribe(response => {
    
      this.loading = false; 

      this.pageCount = response.headers.get('X-Pagination-Page-Count');
      this.currentPage = response.headers.get('X-Pagination-Current-Page');

      this.shorlisted = response.json();

      if(this.shorlisted.length == 0)
        this.noCandidates = true;
    },
    error => { 
      this.loading = false; 
    });
  }
  
  /**
   * Method perform infinite scroll which 
   * will load more data just like pagination
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage >= this.pageCount) {
        return infiniteScroll.complete();
    }

    this.currentPage += 1;
    this.loading = true;
    this.jobService.getShortlistedProfile(this.currentPage, this.job_uuid, this.type).subscribe(items => {
        this.loading = false; 
        for (let item of items.json()) {
            this.shorlisted.push(item);
        }
        infiniteScroll.complete();
    },
    error => { infiniteScroll.complete(); });
  }

  /**
   * show candidate page
   * @param candidate_uuid 
   */
  showCandidateDetailPage(candidate_uuid: number) {
    this.navCtrl.push('candidate-detail', {
      'candidate_uuid': candidate_uuid,
      'job_uuid': this.job_uuid
    });
  }

  /**
   * Close view file
   */
  dismiss() {
    this._viewCtrl.dismiss();
  }
}
