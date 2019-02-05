import { Component } from '@angular/core';
import {IonicPage, NavController} from 'ionic-angular';
// Models
import {EmployerAccessRequest} from "../../../../models/employer.access.request";
import {EmployerAccessRequestService} from "../../../../providers/logged-in/employer.access.request.service";

@IonicPage({
    name: 'employer-access-request-list',
    segment: 'employer-access-request-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-access-request-list',
  templateUrl: 'access-request-list.html'
})
export class EmployerAccessRequestListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalEmployers: number;
  public loading: boolean = false;

  public filterParams = {
    name: null
  };

  public requests: EmployerAccessRequest[];

  constructor(
    public navCtrl: NavController,
    public employerAccessRequestService: EmployerAccessRequestService
  ) {}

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
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.totalEmployers = response.headers.get('X-Pagination-Total-Count');
      this.requests = response.json();
    },
    error => {},
    () => {this.loading = false;}
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    
    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }
    
    this.currentPage++;

    this.employerAccessRequestService.list(this.currentPage).subscribe(response => {
      for(let request of response.json()) {
        this.requests.push(request);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.navCtrl.push('employer-access-request-view', {
      'model': model,
      'employer_uuid': model.employer_uuid
    });
  }
}
