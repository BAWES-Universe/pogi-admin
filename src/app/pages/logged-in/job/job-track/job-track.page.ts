import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
//services
import { JobService } from 'src/app/services/logged-in/job.service';


@Component({
  selector: 'app-job-track',
  templateUrl: './job-track.page.html',
  styleUrls: ['./job-track.page.scss'],
})
@PreLoad('CandidateViewPage')
export class JobTrackPage implements OnInit {

  public pageCount = 0;
  public currentPage = 1;

  public shorlisted: any[];
  public job_uuid: string;
  public type: string;

  public noCandidates: boolean = false;

  public loading: boolean = false;

  constructor(
    public router: Router,
    public route: ActivatedRoute,
    public modalCtrl: ModalController,
    public jobService: JobService,
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    this.job_uuid = this.route.snapshot.paramMap.get('job_uuid');
    this.type = this.route.snapshot.paramMap.get('type');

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

      this.pageCount = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.currentPage = parseInt(response.headers.get('X-Pagination-Current-Page'));

      this.shorlisted = response.json();

      if (this.shorlisted.length == 0)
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
      return infiniteScroll.target.complete();
    }

    this.currentPage += 1;
    
    this.loading = true;

    this.jobService.getShortlistedProfile(this.currentPage, this.job_uuid, this.type).subscribe(items => {
      this.loading = false;
      
      for (let item of items.json()) {
        this.shorlisted.push(item);
      }

      infiniteScroll.target.complete();
    },
    error => { 
      this.loading = false;

      infiniteScroll.target.complete(); 
    });
  }

  /**
   * show candidate page
   * @param candidate_uuid 
   */
  showCandidateDetailPage(candidate_uuid: number) {
    this.router.navigate(['candidate-detail', {
      'candidate_uuid': candidate_uuid,
      'job_uuid': this.job_uuid
    }]);
  }

  /**
   * Close view file
   */
  dismiss() {
    this.modalCtrl.dismiss();
  }
}
