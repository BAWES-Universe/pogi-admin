import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
// services
import { EmployerAccessRequestService } from 'src/app/services/logged-in/employer.access.request.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';
// models
import { EmployerAccessRequest } from 'src/app/models/employer.access.request';


@Component({
  selector: 'app-access-request-list',
  templateUrl: './access-request-list.page.html',
  styleUrls: ['./access-request-list.page.scss'],
})
@PreLoad('AccessRequestViewPage')
export class AccessRequestListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalEmployers: number;
  public loading = false;

  public filterParams = {
    name: null
  };

  public requests: EmployerAccessRequest[] = [];

  constructor(
    public router: Router,
    public imageErrorService: ImageErrorService,
    public employerAccessRequestService: EmployerAccessRequestService
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      name: null
    };
    this.loadData(1);
  }

  /**
   * load agent list
   * @param page
   */
  loadData(page: number) {

    this.requests = [];

    // Load list of agent
    this.loading = true;
    this.employerAccessRequestService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalEmployers = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.requests = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.loading = true; 

    this.employerAccessRequestService.list(this.currentPage).subscribe(response => {
      for (const request of response.json()) {
        this.requests.push(request);
      }
      
      this.loading = false; 

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.router.navigate(['access-request-view', model.request_uuid]);
  }

  /**
   * log image load error in backend 
   * @param employer 
   */
  onImageLoadError(employer) {

    this.imageErrorService.create(
      employer.employer_uuid,
      employer.employer_logo,
      'employer'
    );

    employer.employer_logo = null;
  }
}
