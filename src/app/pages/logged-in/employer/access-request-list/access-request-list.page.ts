import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
//services
import { EmployerAccessRequestService } from 'src/app/services/logged-in/employer.access.request.service';
//models
import { EmployerAccessRequest } from 'src/app/models/employer.access.request';


@Component({
  selector: 'app-access-request-list',
  templateUrl: './access-request-list.page.html',
  styleUrls: ['./access-request-list.page.scss'],
})
export class AccessRequestListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalEmployers: number;
  public loading: boolean = false;

  public filterParams = {
    name: null
  };

  public requests: EmployerAccessRequest[];

  constructor(
    private router: Router,
    public employerAccessRequestService: EmployerAccessRequestService
  ) { }

  ngOnInit() {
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
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalEmployers = response.headers.get('X-Pagination-Total-Count');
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

    this.employerAccessRequestService.list(this.currentPage).subscribe(response => {
      for (let request of response.json()) {
        this.requests.push(request);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.router.navigate(['employer-access-request-view', {
      //'model': model,
      'employer_uuid': model.employer_uuid
    }]);
  }
}
