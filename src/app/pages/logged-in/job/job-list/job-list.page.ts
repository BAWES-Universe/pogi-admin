import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//services
import { JobService } from 'src/app/services/logged-in/job.service';
import { JobTypeService } from 'src/app/services/logged-in/job.type.service';
//models
import { Job } from 'src/app/models/job';


@Component({
  selector: 'app-job-list',
  templateUrl: './job-list.page.html',
  styleUrls: ['./job-list.page.scss'],
})
@PreLoad('JobViewPage')
export class JobListPage implements OnInit {

  public currentPage: number = 1;
  public totalPage = 0;
  public totalJobs = 0;
  public loading: boolean = false;

  public jobs: Job[];
  public jobTypeListData = [];

  public filterParams: {
    job_title: string,
    job_type_uuid: any,
    job_is_remote_work: number,
    job_pay: number,
    job_status: any
  } = {
      job_title: null,
      job_type_uuid: null,
      job_is_remote_work: null,
      job_pay: null,
      job_status: null
    };

  constructor(
    public router: Router,
    public route: ActivatedRoute,
    public jobService: JobService,
    public jobTypeService: JobTypeService
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    this.filterParams.job_status = this.route.snapshot.paramMap.get('job_status');

    this.loadData(this.currentPage);
    this.loadJobTypes();
  }

  /**
   * load major list
   * @param page 
   */
  loadData(page: number) {

    if (page == 1)
      this.jobs = [];

    // Load list of major
    this.loading = true;

    this.jobService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalJobs = response.headers.get('X-Pagination-Total-Count');
      this.jobs = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
  }

  /**
   * Load job types 
   */
  loadJobTypes() {
    this.jobTypeService.list(1).subscribe(result => {
      this.jobTypeListData = result.json();
    });
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';

    if (this.filterParams.job_title)
      url += '&job_title=' + encodeURIComponent(this.filterParams.job_title);

    if (this.filterParams.job_type_uuid && this.filterParams.job_type_uuid != 'All')
      url += '&job_type_uuid=' + encodeURIComponent(this.filterParams.job_type_uuid);

    if (this.filterParams.job_is_remote_work)
      url += '&job_is_remote_work=1';

    if (this.filterParams.job_pay)
      url += '&job_pay=1';

    if (this.filterParams.job_status && this.filterParams.job_status != 'All')
      url += '&job_status=' + this.filterParams.job_status;

    return url;
  }

  /**
   * Reset filter 
   */
  resetFilter() {
    this.filterParams = {
      job_title: null,
      job_type_uuid: null,
      job_is_remote_work: null,
      job_pay: null,
      job_status: null
    };
    this.loadData(1);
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

    this.jobService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for (let job of response.json()) {
        this.jobs.push(job);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['job-view', model.job_uuid]);
  }
}
